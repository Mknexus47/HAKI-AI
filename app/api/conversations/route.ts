// /api/conversations — private Ask conversation history for signed-in users.
//
// GET    /api/conversations                 → list current user's conversations
// GET    /api/conversations?id=<uuid>       → conversation metadata + messages
// POST   /api/conversations                 → create conversation (optionally with first Q/A)
// PATCH  /api/conversations                 → rename conversation { id, title }
// DELETE /api/conversations?id=<uuid>       → delete conversation (cascades messages)
//
// Owner-only via Supabase RLS (migration 20261217000000_legal_platform.sql).
// Guests get 401; missing tables return an empty list / friendly migration hint.

import { createClient } from "@/lib/supabase-server"

function isMissingTable(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    /does not exist|schema cache/i.test(error.message ?? "")
  )
}

async function getAuth() {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    return { supabase, user }
  } catch {
    return { supabase: null, user: null }
  }
}

function unauthorized() {
  return Response.json(
    { error: "Sign in to view or save conversations." },
    { status: 401 },
  )
}

export async function GET(request: Request) {
  const { supabase, user } = await getAuth()
  if (!supabase || !user) return unauthorized()

  const id = new URL(request.url).searchParams.get("id")?.trim()

  if (id) {
    const { data: conversation, error: conversationError } = await supabase
      .from("chat_conversations")
      .select("id,title,language,created_at,updated_at")
      .eq("id", id)
      .eq("user_id", user.id)
      .maybeSingle()
    if (conversationError) {
      if (isMissingTable(conversationError)) {
        return Response.json({ conversation: null, messages: [], migrationRequired: true })
      }
      return Response.json({ error: "Could not load the conversation." }, { status: 500 })
    }
    if (!conversation) {
      return Response.json({ error: "Conversation not found." }, { status: 404 })
    }
    const { data: messages, error: messagesError } = await supabase
      .from("chat_messages")
      .select("id,conversation_id,role,content,sources,meta,created_at")
      .eq("conversation_id", id)
      .eq("user_id", user.id)
      .order("created_at", { ascending: true })
    if (messagesError) {
      if (isMissingTable(messagesError)) {
        return Response.json({ conversation, messages: [], migrationRequired: true })
      }
      return Response.json({ error: "Could not load conversation messages." }, { status: 500 })
    }
    return Response.json({ conversation, messages: messages ?? [] })
  }

  const { data: conversations, error } = await supabase
    .from("chat_conversations")
    .select("id,title,language,created_at,updated_at")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false })
    .limit(50)
  if (error) {
    if (isMissingTable(error)) {
      return Response.json({ conversations: [], migrationRequired: true })
    }
    return Response.json({ error: "Could not load conversations." }, { status: 500 })
  }
  return Response.json({ conversations: conversations ?? [] })
}

export async function POST(request: Request) {
  const { supabase, user } = await getAuth()
  if (!supabase || !user) return unauthorized()

  let body: {
    id?: string
    conversation_id?: string
    title?: string
    language?: string
    question?: string
    answer?: string
    role?: string
    content?: string
    sources?: unknown
    meta?: unknown
  }
  try {
    body = (await request.json()) as typeof body
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 })
  }

  const language = body.language === "sw" ? "sw" : "en"
  const requestedConversationId = (body.conversation_id ?? body.id)?.trim()

  if (requestedConversationId && (body.question || body.answer || body.content)) {
    const { data: existing, error: existingError } = await supabase
      .from("chat_conversations")
      .select("id,title,language,created_at,updated_at")
      .eq("id", requestedConversationId)
      .eq("user_id", user.id)
      .maybeSingle()
    if (existingError) {
      if (isMissingTable(existingError)) {
        return Response.json(
          { error: "Conversation tables are not set up yet.", code: "migration-required" },
          { status: 503 },
        )
      }
      return Response.json({ error: "Could not save the message." }, { status: 500 })
    }
    if (!existing) {
      return Response.json({ error: "Conversation not found." }, { status: 404 })
    }
    const rows: Array<Record<string, unknown>> = []
    if (body.question) {
      rows.push({
        conversation_id: existing.id,
        user_id: user.id,
        role: "user",
        content: String(body.question).trim(),
        sources: [],
        meta: {},
      })
    }
    if (body.answer) {
      rows.push({
        conversation_id: existing.id,
        user_id: user.id,
        role: "assistant",
        content: String(body.answer).trim(),
        sources: Array.isArray(body.sources) ? body.sources : [],
        meta: body.meta && typeof body.meta === "object" ? body.meta : {},
      })
    }
    if (!body.answer && body.content) {
      rows.push({
        conversation_id: existing.id,
        user_id: user.id,
        role: body.role === "assistant" ? "assistant" : "user",
        content: String(body.content).trim(),
        sources: Array.isArray(body.sources) ? body.sources : [],
        meta: body.meta && typeof body.meta === "object" ? body.meta : {},
      })
    }
    if (rows.length === 0) {
      return Response.json({ error: "Nothing to save." }, { status: 400 })
    }
    const { error: insertError } = await supabase.from("chat_messages").insert(rows)
    if (insertError) {
      return Response.json({ error: "Could not save the message." }, { status: 500 })
    }
    await supabase
      .from("chat_conversations")
      .update({ updated_at: new Date().toISOString() })
      .eq("id", existing.id)
      .eq("user_id", user.id)
    return Response.json({ conversation: existing, saved: rows.length }, { status: 201 })
  }

  const title =
    (typeof body.title === "string" && body.title.trim().slice(0, 120)) ||
    (typeof body.question === "string" && body.question.trim().slice(0, 80)) ||
    "New conversation"
  const { data: created, error } = await supabase
    .from("chat_conversations")
    .insert({ user_id: user.id, title, language })
    .select("id,title,language,created_at,updated_at")
    .single()
  if (error) {
    if (isMissingTable(error)) {
      return Response.json(
        { error: "Conversation tables are not set up yet.", code: "migration-required" },
        { status: 503 },
      )
    }
    return Response.json({ error: "Could not create conversation." }, { status: 500 })
  }
  return Response.json({ conversation: created }, { status: 201 })
}

export async function PATCH(request: Request) {
  const { supabase, user } = await getAuth()
  if (!supabase || !user) return unauthorized()

  let body: { id?: string; title?: string }
  try {
    body = (await request.json()) as typeof body
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 })
  }
  const id = body.id?.trim()
  const title = body.title?.replace(/\s+/g, " ").trim().slice(0, 120)
  if (!id || !title) {
    return Response.json({ error: "id and title are required." }, { status: 400 })
  }
  const { data: updated, error } = await supabase
    .from("chat_conversations")
    .update({ title })
    .eq("id", id)
    .eq("user_id", user.id)
    .select("id,title,language,created_at,updated_at")
    .maybeSingle()
  if (error) {
    if (isMissingTable(error)) {
      return Response.json(
        { error: "Conversation tables are not set up yet.", code: "migration-required" },
        { status: 503 },
      )
    }
    return Response.json({ error: "Could not rename conversation." }, { status: 500 })
  }
  if (!updated) {
    return Response.json({ error: "Conversation not found." }, { status: 404 })
  }
  return Response.json({ conversation: updated })
}

export async function DELETE(request: Request) {
  const { supabase, user } = await getAuth()
  if (!supabase || !user) return unauthorized()

  let id = new URL(request.url).searchParams.get("id")?.trim()
  if (!id) {
    try {
      const body = (await request.json()) as { id?: string }
      id = body.id?.trim()
    } catch {
      // no body; id may still be in query string
    }
  }
  if (!id) {
    return Response.json({ error: "id is required." }, { status: 400 })
  }
  const { error } = await supabase
    .from("chat_conversations")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id)
  if (error) {
    if (isMissingTable(error)) {
      return Response.json(
        { error: "Conversation tables are not set up yet.", code: "migration-required" },
        { status: 503 },
      )
    }
    return Response.json({ error: "Could not delete conversation." }, { status: 500 })
  }
  return Response.json({ ok: true })
}

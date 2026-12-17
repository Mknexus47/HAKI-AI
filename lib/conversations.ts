import { createClient } from "@/lib/supabase-server"
import type { RagSource } from "@/lib/rag"
import type { Language } from "@/lib/i18n"

export interface ConversationSummary {
  id: string
  title: string
  language: Language | string
  created_at: string
  updated_at: string
  preview?: string | null
  message_count?: number
}

export interface StoredMessage {
  id: string
  conversation_id: string
  role: "user" | "assistant"
  content: string
  sources: RagSource[]
  meta: Record<string, unknown>
  created_at: string
}

export interface SaveExchangeInput {
  conversationId?: string | null
  question: string
  lang: Language
  answer: string
  sources: RagSource[]
  meta: Record<string, unknown>
}

export interface SaveExchangeResult {
  conversationId: string | null
  saved: boolean
}

/**
 * Persist a question/answer exchange for the signed-in user. Guests are
 * silently skipped (returns conversationId null). Any DB/migration error is
 * swallowed so Ask keeps working before the migration is applied.
 */
export async function saveExchangeForCurrentUser(
  input: SaveExchangeInput,
): Promise<SaveExchangeResult> {
  try {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return { conversationId: input.conversationId ?? null, saved: false }

    let conversationId = input.conversationId?.trim() || null
    if (conversationId) {
      const { data: existing } = await supabase
        .from("chat_conversations")
        .select("id")
        .eq("id", conversationId)
        .eq("user_id", user.id)
        .maybeSingle()
      if (!existing) conversationId = null
    }

    if (!conversationId) {
      const title = input.question.replace(/\s+/g, " ").trim().slice(0, 80) || "New conversation"
      const { data: created, error: createError } = await supabase
        .from("chat_conversations")
        .insert({ user_id: user.id, title, language: input.lang })
        .select("id")
        .single()
      if (createError || !created) return { conversationId: null, saved: false }
      conversationId = created.id as string
    }

    const rows = [
      {
        conversation_id: conversationId,
        user_id: user.id,
        role: "user",
        content: input.question,
        sources: [],
        meta: {},
      },
      {
        conversation_id: conversationId,
        user_id: user.id,
        role: "assistant",
        content: input.answer,
        sources: input.sources,
        meta: input.meta,
      },
    ]
    const { error: insertError } = await supabase.from("chat_messages").insert(rows)
    if (insertError) {
      return { conversationId, saved: false }
    }

    await supabase
      .from("chat_conversations")
      .update({ updated_at: new Date().toISOString(), language: input.lang })
      .eq("id", conversationId)
      .eq("user_id", user.id)

    return { conversationId, saved: true }
  } catch {
    return { conversationId: input.conversationId ?? null, saved: false }
  }
}

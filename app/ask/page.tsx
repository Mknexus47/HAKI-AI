"use client";

import * as React from "react";
import Link from "next/link";
import { ExternalLink, Plus, Send, Trash2, TreeDeciduous } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageShell from "@/components/layout/PageShell";
import Feedback from "@/components/ui/feedback";
import { useLanguage } from "@/components/language-provider";
import { useOnlineStatus } from "@/components/offline-support";
import { moderateQuestion, isTemporarilyBanned } from "@/lib/moderation";
import {
  getAnswer,
  type ChatMessage as Message,
} from "@/lib/chat";
import type { RagSource } from "@/lib/rag";

interface DisplayMessage extends Message {
  sources?: RagSource[];
  followUps?: string[];
  citationsVerified?: boolean;
}

interface ConversationSummary {
  id: string;
  title: string;
  language: string;
  created_at: string;
  updated_at: string;
}

interface StoredMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: RagSource[];
  meta?: {
    followUps?: unknown;
    citationsVerified?: unknown;
  };
}

export default function AskPage() {
  const { t, lang } = useLanguage();
  const online = useOnlineStatus();
  const [messages, setMessages] = React.useState<DisplayMessage[]>([]);
  const [input, setInput] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [greeting, setGreeting] = React.useState("");
  const [conversationId, setConversationId] = React.useState<string | null>(null);
  const [conversations, setConversations] = React.useState<ConversationSummary[]>([]);
  const [historyOpen, setHistoryOpen] = React.useState(false);
  const [loadingHistory, setLoadingHistory] = React.useState(false);
  // Monotonic id so a slow moderation call can never attach its response
  // to a newer question (no stale responses on rapid consecutive sends).
  const requestId = React.useRef(0);

  const refreshConversations = React.useCallback(async () => {
    try {
      const response = await fetch("/api/conversations", { cache: "no-store" });
      if (!response.ok) {
        setConversations([]);
        return;
      }
      const data = (await response.json()) as {
        conversations?: ConversationSummary[];
      };
      setConversations(
        Array.isArray(data.conversations) ? data.conversations : [],
      );
    } catch {
      setConversations([]);
    }
  }, []);

  React.useEffect(() => {
    void refreshConversations();
  }, [refreshConversations]);

  React.useEffect(() => {
    const welcome = `${t("ask.greeting")}\n\n${t("scope.limitation")}`;
    setMessages([{ role: "assistant", text: welcome }]);
    setGreeting(welcome);
    setConversationId(null);
  }, [t]);

  const startNewConversation = () => {
    if (sending) return;
    const welcome = `${t("ask.greeting")}\n\n${t("scope.limitation")}`;
    requestId.current += 1;
    setMessages([{ role: "assistant", text: welcome }]);
    setGreeting(welcome);
    setConversationId(null);
    setInput("");
    setHistoryOpen(false);
  };

  const openConversation = async (id: string) => {
    if (sending) return;
    setLoadingHistory(true);
    try {
      const response = await fetch(
        `/api/conversations?id=${encodeURIComponent(id)}`,
        { cache: "no-store" },
      );
      if (!response.ok) return;
      const data = (await response.json()) as { messages?: StoredMessage[] };
      const stored = Array.isArray(data.messages) ? data.messages : [];
      const welcome = `${t("ask.greeting")}\n\n${t("scope.limitation")}`;
      const loaded: DisplayMessage[] = stored.map((message) => ({
        role: message.role === "assistant" ? "assistant" : "user",
        text: message.content,
        sources: Array.isArray(message.sources) ? message.sources : [],
        followUps: Array.isArray(message.meta?.followUps)
          ? message.meta.followUps.filter(
              (item): item is string => typeof item === "string",
            )
          : [],
        citationsVerified: message.meta?.citationsVerified !== false,
      }));
      requestId.current += 1;
      setGreeting(welcome);
      setMessages([{ role: "assistant", text: welcome }, ...loaded]);
      setConversationId(id);
      setHistoryOpen(false);
    } catch {
      return;
    } finally {
      setLoadingHistory(false);
    }
  };

  const deleteConversation = async (id: string) => {
    if (sending) return;
    if (
      !window.confirm(
        lang === "sw"
          ? "Futa mazungumzo haya?"
          : "Delete this conversation?",
      )
    ) {
      return;
    }
    try {
      const response = await fetch(
        `/api/conversations?id=${encodeURIComponent(id)}`,
        { method: "DELETE" },
      );
      if (!response.ok) return;
      if (id === conversationId) startNewConversation();
      await refreshConversations();
    } catch {
      return;
    }
  };

  const handleSend = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const question = input.trim();
    if (!question || sending || !online) return;
    const currentRequest = requestId.current + 1;
    requestId.current = currentRequest;
    setSending(true);
    setInput("");
    const priorHistory = messages
      .filter((message) => message.text !== greeting)
      .slice(-8)
      .map((message) => ({ role: message.role, text: message.text }));

    try {
      const moderation = await moderateQuestion(question);
      // A newer send superseded this one — drop the stale result.
      if (requestId.current !== currentRequest) return;

      if (moderation.action === "ban") {
        setMessages((current) => [
          ...current,
          { role: "user", text: question },
          { role: "assistant", text: t("moderation.banned") },
        ]);
        return;
      }

      if (moderation.action === "flag") {
        setMessages((current) => [
          ...current,
          { role: "user", text: question },
          { role: "assistant", text: t("moderation.paused") },
        ]);
        return;
      }

      // RAG path: the server retrieves verified Kenyan law sources, asks
      // Gemini to answer only from them, and falls back to an extractive
      // answer or the local template if anything fails. Client-side
      // getAnswer remains the offline/network fallback below.
      let answer: DisplayMessage;
      try {
        const response = await fetch("/api/ask", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question,
            lang,
            history: priorHistory,
            conversationId,
          }),
        });
        if (!response.ok) throw new Error("ask failed");
        const data = (await response.json()) as {
          answer: string;
          sources?: RagSource[];
          followUps?: string[];
          citationsVerified?: boolean;
          conversationId?: string | null;
        };
        answer = {
          role: "assistant",
          text: data.answer,
          offerHelp: !data.sources || data.sources.length === 0,
          sources: data.sources ?? [],
          followUps: Array.isArray(data.followUps) ? data.followUps : [],
          citationsVerified: data.citationsVerified !== false,
        };
        if (data.conversationId) {
          setConversationId(data.conversationId);
          void refreshConversations();
        }
      } catch {
        // Offline / network failure — deterministic local template.
        answer = getAnswer(question, lang);
      }
      setMessages((current) => [
        ...current,
        { role: "user", text: question },
        answer,
      ]);
    } catch {
      if (requestId.current !== currentRequest) return;
      setMessages((current) => [
        ...current,
        { role: "user", text: question },
        {
          role: "assistant",
          text: t("ask.error"),
        },
      ]);
    } finally {
      if (requestId.current === currentRequest) setSending(false);
    }
  };

  const offline = !online;

  return (
    <PageShell>
      <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
        {t("ask.title")}
      </h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">
        {t("ask.intro")}
      </p>

      <div className="mt-6 flex max-w-4xl flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="rounded-full"
          onClick={() => setHistoryOpen((open) => !open)}
          disabled={loadingHistory}
        >
          {lang === "sw" ? "Historia ya mazungumzo" : "Conversation history"}
          {conversations.length > 0 ? ` (${conversations.length})` : ""}
        </Button>
        {conversationId ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={startNewConversation}
            disabled={sending}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {lang === "sw" ? "Mazungumzo mapya" : "New conversation"}
          </Button>
        ) : null}
      </div>

      {historyOpen ? (
        <div className="mt-3 max-w-4xl rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          {conversations.length === 0 ? (
            <p className="text-sm text-slate-500">
              {lang === "sw"
                ? "Hakuna mazungumzo yaliyohifadhiwa bado. Mazungumzo ya akaunti zilizoingia yanaonekana hapa."
                : "No saved conversations yet. Conversations from signed-in accounts appear here."}
            </p>
          ) : (
            <ul className="space-y-2">
              {conversations.map((conversation) => (
                <li
                  key={conversation.id}
                  className="flex items-center gap-2"
                >
                  <button
                    type="button"
                    onClick={() => {
                      void openConversation(conversation.id);
                    }}
                    disabled={sending || loadingHistory}
                    className={`min-w-0 flex-1 rounded-lg px-3 py-2 text-left text-sm transition-colors disabled:opacity-50 ${
                      conversationId === conversation.id
                        ? "bg-slate-900 text-white"
                        : "hover:bg-slate-50"
                    }`}
                  >
                    <span className="block truncate font-medium">
                      {conversation.title}
                    </span>
                    <span
                      className={`text-xs ${
                        conversationId === conversation.id
                          ? "text-slate-200"
                          : "text-slate-500"
                      }`}
                    >
                      {new Date(conversation.updated_at).toLocaleDateString(
                        lang === "sw" ? "sw-KE" : "en-KE",
                        { day: "numeric", month: "short", year: "numeric" },
                      )}
                    </span>
                  </button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label={
                      lang === "sw"
                        ? "Futa mazungumzo"
                        : "Delete conversation"
                    }
                    onClick={() => {
                      void deleteConversation(conversation.id);
                    }}
                    disabled={sending}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      <div className="card-gradient mt-8 max-w-4xl rounded-xl border p-6 shadow-sm">
        {offline ? (
          <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900">
            {t("ask.offline")}
          </div>
        ) : null}

        <div
          aria-live="polite"
          className="max-h-[480px] space-y-4 overflow-y-auto"
        >
          {messages.map((message, index) =>
            message.role === "user" ? (
              <div
                key={index}
                className="ml-auto max-w-[85%] rounded-lg rounded-br-sm bg-slate-900 px-4 py-3 text-sm leading-relaxed text-white"
              >
                {message.text}
              </div>
            ) : (
              <div key={index} className="max-w-[92%]">
                <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#e5342b]">
                  <TreeDeciduous className="h-3.5 w-3.5" aria-hidden="true" />
                  HAKI AI
                </p>
                <div className="whitespace-pre-line rounded-lg rounded-tl-sm border border-slate-200 bg-white px-4 py-3 text-sm leading-relaxed text-slate-700">
                  {message.text}
                  {message.citationsVerified === false ? (
                    <p className="mt-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                      {lang === "sw"
                        ? "Baadhi ya marejeleo hayakuweza kuthibitishwa. Thibitisha maelezo kwenye Kenya Law."
                        : "Some citations could not be verified. Confirm the details on Kenya Law."}
                    </p>
                  ) : null}
                  {message.followUps && message.followUps.length > 0 ? (
                    <div className="mt-3">
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {lang === "sw"
                          ? "Unaweza pia kuuliza"
                          : "You might also ask"}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {message.followUps.map((followUp, followUpIndex) => (
                          <button
                            key={`${followUp}-${followUpIndex}`}
                            type="button"
                            onClick={() => setInput(followUp)}
                            disabled={sending || offline}
                            className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-left text-xs text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50"
                          >
                            {followUp}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  {message.offerHelp ? (
                    <p className="mt-2">
                      <Link
                        href="/legal-aid"
                        className="font-semibold text-[#c0221b] underline underline-offset-2"
                      >
                        {t("legalAid.getHelp")} →
                      </Link>
                    </p>
                  ) : null}
                  {message.sources && message.sources.length > 0 ? (
                    <div className="mt-3 border-t border-slate-100 pt-3">
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                        {lang === "sw"
                          ? "Vyanzo vilivyopatikana (thibitisha Kenya Law)"
                          : "Retrieved sources (verify on Kenya Law)"}
                      </p>
                      <ul className="space-y-1.5">
                        {message.sources.map((source, sourceIndex) => (
                          <li key={sourceIndex}>
                            <a
                              href={source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-start gap-1.5 text-xs font-medium text-[#c0221b] hover:underline"
                            >
                              <ExternalLink
                                className="mt-0.5 h-3 w-3 shrink-0"
                                aria-hidden="true"
                              />
                              <span>
                                {source.section} — {source.title} (
                                {source.citation})
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
                {message.text !== greeting ? (
                  <Feedback context="chat" />
                ) : null}
              </div>
            )
          )}
          {isTemporarilyBanned() ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {t("moderation.banned")}
            </div>
          ) : null}
          {sending ? (
            <div className="max-w-[92%]">
              <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#e5342b]">
                <TreeDeciduous className="h-3.5 w-3.5" aria-hidden="true" />
                HAKI AI
              </p>
              <div className="inline-flex items-center gap-2 rounded-lg rounded-tl-sm border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#e5342b]" />
                {lang === "sw"
                  ? "Inatafuta vyanzo vya kisheria…"
                  : "Searching verified legal sources…"}
              </div>
            </div>
          ) : null}
        </div>

        <form onSubmit={handleSend} className="mt-6 flex gap-3">
          <label htmlFor="legal-question" className="sr-only">
            {t("ask.title")}
          </label>
          <input
            id="legal-question"
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={offline ? t("ask.offline") : t("ask.placeholder")}
            disabled={offline || sending}
            className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-ring disabled:cursor-not-allowed disabled:bg-slate-50"
          />
          <Button
            type="submit"
            disabled={offline || sending}
            className="btn-gradient-primary h-10 rounded-full px-5 text-sm font-semibold"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {t("common.send")}
          </Button>
        </form>
      </div>

      <p className="mt-6 max-w-4xl text-sm leading-relaxed text-slate-500">
        {t("ask.disclaimer")}
      </p>
    </PageShell>
  );
}

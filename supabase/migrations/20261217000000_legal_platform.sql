-- HAKI AI — comprehensive legal platform schema
-- Run after 20260925235900_haki_ai_mvp_schema.sql and
-- 20261012000000_legal_grounding.sql.
-- Run in: Supabase Dashboard → SQL Editor → Run, or supabase db push.

-- ============================================================
-- Ask conversations (private to each signed-in user)
-- ============================================================
create table if not exists public.chat_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  title text not null default 'New conversation',
  language text not null default 'en' check (language in ('en', 'sw')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists chat_conversations_user_updated_idx
  on public.chat_conversations (user_id, updated_at desc);

-- ============================================================
-- Ask messages (user + assistant turns with sources/meta)
-- ============================================================
create table if not exists public.chat_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.chat_conversations on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  content text not null,
  sources jsonb not null default '[]'::jsonb,
  meta jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists chat_messages_conversation_created_idx
  on public.chat_messages (conversation_id, created_at asc);

-- ============================================================
-- Private knowledge-library documents (user-authored/ingested)
-- ============================================================
create table if not exists public.legal_kb_documents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users on delete cascade,
  title text not null,
  source_type text not null default 'guide',
  status text not null default 'draft',
  content text not null default '',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists legal_kb_documents_user_updated_idx
  on public.legal_kb_documents (user_id, updated_at desc);

-- ============================================================
-- Row Level Security: owner-only
-- ============================================================
alter table public.chat_conversations enable row level security;
alter table public.chat_messages enable row level security;
alter table public.legal_kb_documents enable row level security;

drop policy if exists "chat_conversations_owner_select" on public.chat_conversations;
drop policy if exists "chat_conversations_owner_insert" on public.chat_conversations;
drop policy if exists "chat_conversations_owner_update" on public.chat_conversations;
drop policy if exists "chat_conversations_owner_delete" on public.chat_conversations;
create policy "chat_conversations_owner_select" on public.chat_conversations
  for select using (auth.uid() = user_id);
create policy "chat_conversations_owner_insert" on public.chat_conversations
  for insert with check (auth.uid() = user_id);
create policy "chat_conversations_owner_update" on public.chat_conversations
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "chat_conversations_owner_delete" on public.chat_conversations
  for delete using (auth.uid() = user_id);

drop policy if exists "chat_messages_owner_select" on public.chat_messages;
drop policy if exists "chat_messages_owner_insert" on public.chat_messages;
drop policy if exists "chat_messages_owner_delete" on public.chat_messages;
create policy "chat_messages_owner_select" on public.chat_messages
  for select using (
    auth.uid() = user_id
    and exists (
      select 1 from public.chat_conversations c
      where c.id = chat_messages.conversation_id and c.user_id = auth.uid()
    )
  );
create policy "chat_messages_owner_insert" on public.chat_messages
  for insert with check (
    auth.uid() = user_id
    and exists (
      select 1 from public.chat_conversations c
      where c.id = chat_messages.conversation_id and c.user_id = auth.uid()
    )
  );
create policy "chat_messages_owner_delete" on public.chat_messages
  for delete using (auth.uid() = user_id);

drop policy if exists "legal_kb_documents_owner_select" on public.legal_kb_documents;
drop policy if exists "legal_kb_documents_owner_insert" on public.legal_kb_documents;
drop policy if exists "legal_kb_documents_owner_update" on public.legal_kb_documents;
drop policy if exists "legal_kb_documents_owner_delete" on public.legal_kb_documents;
create policy "legal_kb_documents_owner_select" on public.legal_kb_documents
  for select using (auth.uid() = user_id);
create policy "legal_kb_documents_owner_insert" on public.legal_kb_documents
  for insert with check (auth.uid() = user_id);
create policy "legal_kb_documents_owner_update" on public.legal_kb_documents
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "legal_kb_documents_owner_delete" on public.legal_kb_documents
  for delete using (auth.uid() = user_id);

-- ============================================================
-- updated_at trigger (namespaced to avoid touching existing helpers)
-- ============================================================
create or replace function public.touch_updated_at_legal_platform()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists chat_conversations_touch_updated_at on public.chat_conversations;
create trigger chat_conversations_touch_updated_at
  before update on public.chat_conversations
  for each row execute function public.touch_updated_at_legal_platform();

drop trigger if exists legal_kb_documents_touch_updated_at on public.legal_kb_documents;
create trigger legal_kb_documents_touch_updated_at
  before update on public.legal_kb_documents
  for each row execute function public.touch_updated_at_legal_platform();

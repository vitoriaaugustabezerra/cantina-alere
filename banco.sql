-- Cantina Alere: cria as tabelas do site.
-- Cole tudo no Supabase → SQL Editor → New query → Run.

create table if not exists pedidos (
  id     text primary key,          -- dia + número do pedido
  dia    date not null,
  n      int  not null,
  dados  jsonb not null,
  criado timestamptz not null default now()
);
create index if not exists pedidos_dia on pedidos (dia);

create table if not exists vales (
  id     text primary key,
  dia    date not null,
  usado  boolean not null default false,
  dados  jsonb not null,
  criado timestamptz not null default now()
);

create table if not exists config (
  chave text primary key,
  valor jsonb
);

-- Deixa o site (chave anon) usar as tabelas
grant usage on schema public to anon, authenticated;
grant select, insert, update on pedidos, vales, config to anon, authenticated;

alter table pedidos enable row level security;
alter table vales   enable row level security;
alter table config  enable row level security;

-- O site pode ler, criar e atualizar. Ninguém apaga pelo site.
create policy "ler"       on pedidos for select using (true);
create policy "criar"     on pedidos for insert with check (true);
create policy "atualizar" on pedidos for update using (true);
create policy "ler"       on vales   for select using (true);
create policy "criar"     on vales   for insert with check (true);
create policy "atualizar" on vales   for update using (true);
create policy "ler"       on config  for select using (true);
create policy "criar"     on config  for insert with check (true);
create policy "atualizar" on config  for update using (true);

-- Atualização na hora (pedido novo aparece na cozinha sem recarregar)
alter publication supabase_realtime add table pedidos, vales, config;

-- Avisos de "pedido pronto" no celular (site fechado)
create table if not exists avisos (
  pedido_id text not null,
  endpoint  text not null,
  sub       jsonb not null,
  criado    timestamptz not null default now(),
  primary key (pedido_id, endpoint)
);
grant insert on avisos to anon, authenticated;
alter table avisos enable row level security;
drop policy if exists "criar" on avisos;
create policy "criar" on avisos for insert with check (true);

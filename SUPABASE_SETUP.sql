-- =============================================
-- FORJANOVA SERVICIOS YA — Base de datos
-- Ejecuta esto en Supabase > SQL Editor
-- =============================================

-- PERFILES (clientes y técnicos)
create table profiles (
  id uuid references auth.users primary key,
  name text not null,
  phone text,
  email text,
  role text check (role in ('client', 'tech')) not null,
  avatar_url text,
  city text default 'Huancayo',
  bio text,
  specialties text[],
  price_day integer,
  price_contract integer,
  rating decimal(2,1) default 0,
  jobs_count integer default 0,
  verified boolean default false,
  available boolean default true,
  status text default 'offline',
  current_lat decimal,
  current_lng decimal,
  last_seen timestamptz,
  created_at timestamptz default now()
);

-- SOLICITUDES (publicadas por clientes)
create table requests (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references profiles(id),
  description text not null,
  category text,
  deadline text,
  address text,
  lat decimal,
  lng decimal,
  status text default 'open' check (status in ('open','accepted','in_progress','completed','cancelled')),
  created_at timestamptz default now()
);

-- COTIZACIONES (enviadas por técnicos)
create table offers (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references requests(id),
  tech_id uuid references profiles(id),
  price integer not null,
  message text,
  availability text,
  status text default 'pending' check (status in ('pending','accepted','rejected')),
  created_at timestamptz default now()
);

-- CHATS
create table chats (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references profiles(id),
  tech_id uuid references profiles(id),
  request_id uuid references requests(id),
  created_at timestamptz default now()
);

-- MENSAJES
create table messages (
  id uuid primary key default gen_random_uuid(),
  chat_id uuid references chats(id),
  sender_id uuid references profiles(id),
  text text not null,
  read boolean default false,
  created_at timestamptz default now()
);

-- TRABAJOS (confirmados)
create table jobs (
  id uuid primary key default gen_random_uuid(),
  request_id uuid references requests(id),
  offer_id uuid references offers(id),
  client_id uuid references profiles(id),
  tech_id uuid references profiles(id),
  status text default 'confirmed' check (status in ('confirmed','in_progress','completed','cancelled')),
  tracking_step integer default 0,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz default now()
);

-- CALIFICACIONES
create table ratings (
  id uuid primary key default gen_random_uuid(),
  tech_id uuid references profiles(id),
  client_id uuid references profiles(id),
  job_id uuid references jobs(id),
  stars integer check (stars between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

-- ESTADOS (stories del técnico)
create table stories (
  id uuid primary key default gen_random_uuid(),
  tech_id uuid references profiles(id),
  type text,
  emoji text,
  label text,
  text text,
  expires_at timestamptz default (now() + interval '24 hours'),
  created_at timestamptz default now()
);

-- =============================================
-- ROW LEVEL SECURITY
-- =============================================

alter table profiles enable row level security;
alter table requests enable row level security;
alter table offers enable row level security;
alter table chats enable row level security;
alter table messages enable row level security;
alter table jobs enable row level security;
alter table ratings enable row level security;
alter table stories enable row level security;

-- Profiles: todos pueden leer, solo tú puedes editar el tuyo
create policy "Profiles visibles para todos" on profiles for select using (true);
create policy "Solo editar perfil propio" on profiles for update using (auth.uid() = id);
create policy "Insertar perfil propio" on profiles for insert with check (auth.uid() = id);

-- Requests: todos pueden leer las abiertas, solo el dueño puede crear/editar
create policy "Requests abiertas visibles" on requests for select using (status = 'open' or client_id = auth.uid());
create policy "Cliente crea su request" on requests for insert with check (auth.uid() = client_id);
create policy "Cliente actualiza su request" on requests for update using (auth.uid() = client_id);

-- Offers: técnicos pueden crear, cliente y técnico involucrado pueden leer
create policy "Ver ofertas propias" on offers for select using (tech_id = auth.uid() or request_id in (select id from requests where client_id = auth.uid()));
create policy "Técnico crea oferta" on offers for insert with check (auth.uid() = tech_id);
create policy "Actualizar oferta" on offers for update using (tech_id = auth.uid() or request_id in (select id from requests where client_id = auth.uid()));

-- Messages: solo participantes del chat
create policy "Ver mensajes del chat" on messages for select using (chat_id in (select id from chats where client_id = auth.uid() or tech_id = auth.uid()));
create policy "Enviar mensaje" on messages for insert with check (auth.uid() = sender_id);

-- Stories: todos ven, solo el técnico crea las suyas
create policy "Stories visibles" on stories for select using (expires_at > now());
create policy "Técnico crea story" on stories for insert with check (auth.uid() = tech_id);

-- Jobs: solo participantes
create policy "Ver trabajos propios" on jobs for select using (client_id = auth.uid() or tech_id = auth.uid());
create policy "Actualizar trabajo" on jobs for update using (client_id = auth.uid() or tech_id = auth.uid());

-- =============================================
-- REALTIME — habilitar tablas en vivo
-- =============================================
alter publication supabase_realtime add table messages;
alter publication supabase_realtime add table offers;
alter publication supabase_realtime add table requests;
alter publication supabase_realtime add table profiles;
alter publication supabase_realtime add table stories;

-- Persianas Bayres — Supabase schema
--
-- Replica la tabla public.citas de producción. Solo estructura: sin datos
-- ni claves. Se puede correr varias veces (if not exists).
--
-- RLS activado y sin policies: el sitio solo accede con la service_role
-- key desde el servidor (lib/supabase-server.ts), que ignora RLS; las
-- claves públicas (anon/authenticated) no pueden leer ni escribir.
--
-- La escribe: app/api/citas/route.ts (formulario de cita de la web).

create table if not exists public.citas (
  id          uuid        primary key default gen_random_uuid(),
  nombre      text        not null,
  telefono    text        not null,
  email       text,
  idioma      text        not null default 'es',
  servicio    text        not null,
  descripcion text,
  zona        text,
  franja      text,
  fecha_pref  date,
  estado      text        not null default 'pendiente',
  origen      text        not null default 'web',
  notas       text,
  created_at  timestamptz not null default now(),
  hora_pref   time
);

alter table public.citas enable row level security;

-- Proyectos nuevos de Supabase no dan permisos por defecto al rol del servidor; sin este grant /api/citas falla con 42501
grant select, insert, update, delete on table public.citas to service_role;

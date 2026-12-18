import { timingSafeEqual } from "node:crypto";
import { getMigrations } from "better-auth/db/migration";
import { getAuth } from "@/lib/auth";
import { getPool } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function tokenMatches(given, expected) {
  const a = Buffer.from(given || "");
  const b = Buffer.from(expected || "");
  return a.length === b.length && a.length > 0 && timingSafeEqual(a, b);
}

// One-time database setup. Visit /api/setup?token=YOUR_SETUP_TOKEN once.
// Safe to run again: it only creates what is missing.
export async function GET(request) {
  const expected = process.env.SETUP_TOKEN;
  if (!expected) {
    return Response.json(
      { error: "Setup is turned off. Add a SETUP_TOKEN environment variable first." },
      { status: 503 }
    );
  }

  const given =
    new URL(request.url).searchParams.get("token") ||
    request.headers.get("x-setup-token");
  if (!tokenMatches(given, expected)) {
    return Response.json({ error: "Wrong token." }, { status: 401 });
  }

  const auth = getAuth();
  const pool = getPool();
  if (!auth || !pool) {
    return Response.json(
      { error: "Add DATABASE_URL and BETTER_AUTH_SECRET first." },
      { status: 503 }
    );
  }

  try {
    const { runMigrations } = await getMigrations(auth.options);
    await runMigrations();

    await pool.query(`
      create table if not exists purchases (
        id bigserial primary key,
        stripe_session_id text unique not null,
        user_id text,
        email text,
        amount_total integer,
        currency text,
        created_at timestamptz not null default now()
      )
    `);

    // Supabase publishes every table in the "public" schema through a public web API.
    // Turning on row-level security with no policies means that API (and anyone holding
    // the public anon key) cannot read or change these tables. This app connects directly
    // to the database, which is not affected.
    for (const table of ['"user"', "session", "account", "verification", "purchases"]) {
      await pool.query(`alter table ${table} enable row level security`);
    }
    await pool.query(`
      do $$
      begin
        if exists (select 1 from pg_roles where rolname = 'anon') then
          revoke all on table "user", session, account, verification, purchases from anon;
        end if;
        if exists (select 1 from pg_roles where rolname = 'authenticated') then
          revoke all on table "user", session, account, verification, purchases from authenticated;
        end if;
      end $$;
    `);

    const { rows } = await pool.query(`
      select c.relname as table, c.relrowsecurity as locked
        from pg_class c join pg_namespace n on n.oid = c.relnamespace
       where n.nspname = 'public'
         and c.relname in ('user', 'session', 'account', 'verification', 'purchases')
       order by c.relname
    `);

    return Response.json({ ok: true, message: "Database is ready.", tables: rows });
  } catch (error) {
    console.error("setup failed", error);
    return Response.json({ error: "Setup failed. Check the logs." }, { status: 500 });
  }
}

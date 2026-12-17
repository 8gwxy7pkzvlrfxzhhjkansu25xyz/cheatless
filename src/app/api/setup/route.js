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
        stripe_session_id text unique notnull,\n        user_id text not null,\n        email text,\n        amount_total integer,\n        currency text,\n        created_at timestamptz not null default now()\n      )\n    `);\n    return Response.json({ ok: true });\n  } catch (error) {\n    return Response.json({ error: error?.message || "Setup failed." }, { status: 500 });\n  }\n}\n
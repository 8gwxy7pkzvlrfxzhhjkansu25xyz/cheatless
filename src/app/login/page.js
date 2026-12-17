"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
export default function LoginPage() {
  const router = useRouter(); const [mode, setMode] = useState("signin"); const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  useEffect(() => { if (new URLSearchParams(window.location.search).get("mode") === "signup") setMode("signup"); }, []);
  async function onSubmit(event) { event.preventDefault(); setError(""); setBusy(true); try { const result = mode === "signup" ? await authClient.signUp.email({ name: name || email, email, password }) : await authClient.signIn.email({ email, password }); if (result.error) setError(result.error.message || "Something went wrong."); else router.push("/account"); } catch { setError("Login is not set up yet."); } finally { setBusy(false); } }
  async function discord() { setError(""); try { const result = await authClient.signIn.social({ provider: "discord", callbackURL: "/account" }); if (result?.error) setError(result.error.message || "Something went wrong."); } catch { setError("Discord login is not available."); } }
  return <main className="auth-page"><h2>{mode === "signup" ? "Create an account" : "Log in"}</h2><form onSubmit={onSubmit}>{mode === "signup" && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />}<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" required /><input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" required />{error && <p className="error">{error}</p>}<button className="btn" disabled={busy}>{busy ? "Please wait..." : mode === "signup" ? "Sign up" : "Log in"}</button></form><button className="btn" type="button" onClick={discord}>Continue with Discord</button></main>;
}

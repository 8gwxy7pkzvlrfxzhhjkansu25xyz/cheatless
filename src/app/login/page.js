"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // "Create account" links open this page straight on the sign-up form.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("mode") === "signup") {
      setMode("signup");
    }
  }, []);

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result =
        mode === "signup"
          ? await authClient.signUp.email({ name: name || email, email, password })
          : await authClient.signIn.email({ email, password });
      if (result.error) {
        setError(result.error.message || "Something went wrong.");
      } else {
        router.push("/account");
      }
    } catch {
      setError("Login is not set up yet.");
    } finally {
      setBusy(false);
    }
  }

  async function discord() {
    setError("");
    try {
      const result = await authClient.signIn.social({
        provider: "discord",
        callbackURL: "/account",
      });
      if (result?.error) setError(result.error.message || "Something went wrong.");\n    }\n  }\n\n  return (\n    <main className="auth-page">\n      <h2>{mode === "signup" ? "Create an account" : "Log in"}</h2>\n      <form onSubmit={onSubmit}>\n        {mode === "signup" && <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" />}\n        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" required />\n        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" required />\n        {error && <p className="error">{error}</p>}\n        <button className="btn" disabled={busy}>{busy ? "Please wait..." : mode === "signup" ? "Sign up" : "Log in"}</button>\n      </form>\n    </main>\n  );\n}\n
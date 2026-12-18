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
      if (result?.error) setError(result.error.message || "Discord login failed.");
    } catch {
      setError("Discord login is not set up yet.");
    }
  }

  return (
    <main>
      <h2>{mode === "signup" ? "Create account" : "Log in"}</h2>
      <div className="card">
        <button type="button" onClick={discord}>
          Continue with Discord
        </button>
        <div className="divider">or use email</div>
        <form onSubmit={onSubmit}>
          {mode === "signup" && (
            <input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
          <input
            type="password"
            placeholder="Password (10+ characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            minLength={10}
            required
          />
          <button type="submit" disabled={busy}>
            {busy ? "Please wait..." : mode === "signup" ? "Create account" : "Log in"}
          </button>
        </form>
        {error && <div className="error">{error}</div>}
        <p className="note">
          {mode === "signup" ? "Already have an account? " : "New here? "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setMode(mode === "signup" ? "signin" : "signup");
              setError("");
            }}
          >
            {mode === "signup" ? "Log in" : "Create one"}
          </a>
        </p>
      </div>
    </main>
  );
}

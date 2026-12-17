"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
export default function AccountPage() {
  const { data: session, isPending } = authClient.useSession();
  const [purchases, setPurchases] = useState([]);
  const [paid, setPaid] = useState(false);
  useEffect(() => { setPaid(new URLSearchParams(window.location.search).get("paid") === "1"); }, []);
  useEffect(() => { if (!session) return; fetch("/api/purchases").then((res) => res.ok ? res.json() : { purchases: [] }).then((data) => setPurchases(data.purchases || [])).catch(() => setPurchases([])); }, [session]);
  async function signOut() { await authClient.signOut(); window.location.href = "/login"; }
  if (isPending) return <main><p>Loading...</p></main>;
  if (!session) return <main><h2>My account</h2><p>You are not logged in. <Link href="/login">Log in</Link></p></main>;
  return <main><h2>My account</h2><div className="card"><p>Signed in as {session.user.email}</p>{paid && <p className="note">Thanks for your purchase. It will show up below in a moment.</p>}<div className="actions"><Link className="btn" href="/shop">Browse the shop</Link><button className="btn" type="button" onClick={signOut}>Sign out</button></div><section><h3>Purchases</h3>{purchases.length === 0 ? <p>No purchases yet.</p> : purchases.map((purchase) => <div className="card" key={purchase.id || purchase.stripe_session_id}><p>{purchase.product_id || "Purchase"}</p></div>)}</section></div></main>;
}

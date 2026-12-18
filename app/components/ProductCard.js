"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ProductCard({ product, game, index = 0 }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function buy() {
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id }),
      });
      if (res.status === 401) {
        router.push("/login");
        return;
      }
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Could not start checkout.");
      }
    } catch {
      setError("Could not start checkout.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="product-card spot reveal" style={{ "--i": index }}>
      <div className={`product-art art-${game.art}`} aria-hidden="true">
        <span>{game.short}</span>
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <p>{product.tagline}</p>
        <div className="product-foot">
          <span className="price">{product.priceLabel}</span>
          {product.available ? (
            <button type="button" onClick={buy} disabled={busy}>
              {busy ? "Please wait..." : "Buy now"}
            </button>
          ) : (
            <button type="button" className="secondary" disabled>
              Not available yet
            </button>
          )}
        </div>
        {error && <div className="error">{error}</div>}
      </div>
    </article>
  );
}

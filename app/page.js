import Link from "next/link";
import Wordmark from "./components/Wordmark";
import { games, products } from "@/lib/products";
import { ACCOUNTS_ENABLED } from "@/lib/site";

const trust = [
  { label: "Secure checkout with Stripe", icon: "lock" },
  { label: "Help in our Discord", icon: "chat" },
  { label: "Updates posted first in Discord", icon: "bolt" },
];

const steps = [
  { title: "Choose your game", text: "Open the shop and pick the game you play to see what is available." },
  { title: "Pick a product", text: "Open a game to see its products, prices and what each one does." },
  { title: "Check out with Stripe", text: "Pay securely with Stripe. Your card details never touch this site." },
];

const perks = [
  { title: "Feature title", text: "Placeholder text. Describe one thing that makes your products worth buying." },
  { title: "Feature title", text: "Placeholder text. Describe how updates and fixes are delivered." },
  { title: "Feature title", text: "Placeholder text. Describe what support buyers can expect." },
  { title: "Feature title", text: "Placeholder text. Describe how buyers get set up and started." },
  { title: "Feature title", text: "Placeholder text. Describe the guides or documentation you offer." },
  { title: "Feature title", text: "Placeholder text. Describe your community and the Discord server." },
];

const faqs = [
  { q: "How do I buy a product?", a: "Open the shop, choose your game and pick a product. Checkout is handled by Stripe." },
  { q: "When can I start buying?", a: "Placeholder answer. Tell people when products go on sale, and watch the Discord for the announcement." },
  { q: "How do I get help?", a: "Join the Discord server and ask in the support channel. Placeholder answer: replace with your real support details." },
  { q: "What payment methods can I use?", a: "Placeholder answer. List the payment methods you turn on in Stripe." },
];

function Icon({ name }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (name === "lock")
    return (
      <svg {...common}>
        <rect x="5" y="11" width="14" height="9" rx="2" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" />
      </svg>
    );
  if (name === "chat")
    return (
      <svg {...common}>
        <path d="M4 5h16v11H9l-5 4z" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M13 3 5 14h6l-1 7 8-11h-6z" />
    </svg>
  );
}

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="hero">
        <span className="pill reveal" style={{ "--i": 0 }}>
          Software for CS2, Roblox and Rust
        </span>
        <h1 className="reveal" style={{ "--i": 1 }}>
          Pick your game.
          <span className="blue">Start playing.</span>
        </h1>
        <p className="lead reveal" style={{ "--i": 2 }}>
          One shop for three games. Choose a product, check out securely and you are done in a minute.
        </p>
        <div className="actions reveal" style={{ "--i": 3 }}>
          <Link className="btn btn-primary" href="/shop">
            Browse the shop <span aria-hidden="true">&rarr;</span>
          </Link>
          <Link className="btn btn-ghost" href="/discord">
            Join the Discord
          </Link>
        </div>
        <ul className="trust reveal" style={{ "--i": 4 }}>
          {trust.map((t) => (
            <li key={t.label}>
              <Icon name={t.icon} />
              {t.label}
            </li>
          ))}
        </ul>
      </section>

      <section className="section tight">
        <p className="eyebrow reveal" style={{ "--i": 5 }}>
          Jump to your game
        </p>
        <div className="jump-grid">
          {games.map((game, i) => {
            const count = products.filter((p) => p.game === game.id).length;
            return (
              <Link
                key={game.id}
                href={`/shop/${game.id}`}
                className={`jump-card art-${game.art} reveal`}
                style={{ "--i": i + 6 }}
              >
                <span className="jump-name">{game.name}</span>
                <span className="jump-meta">
                  {count} {count === 1 ? "product" : "products"}
                </span>
              </Link>
            );
          })}
          <Link href="/shop" className="jump-card jump-all reveal" style={{ "--i": 9 }}>
            <span className="jump-arrow" aria-hidden="true">
              &rarr;
            </span>
            <span className="jump-name">All games</span>
            <span className="jump-meta">{games.length} games</span>
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <h2>Featured</h2>
            <p className="sub">The first products going on sale.</p>
          </div>
          <Link href="/shop" className="more-link">
            See all &rarr;
          </Link>
        </div>
        <div className="feat-grid">
          {featured.map((p) => {
            const game = games.find((g) => g.id === p.game);
            return (
              <Link key={p.id} href={`/shop/${p.game}`} className="feat-card">
                <span className={`feat-art art-${game.art}`} aria-hidden="true">
                  {game.short}
                </span>
                <span className="feat-body">
                  <span className="feat-name">{p.name}</span>
                  <span className="feat-game">{game.name}</span>
                  <span className="feat-price">{p.priceLabel}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section">
        <div className="brand-panel">
          <Wordmark className="brand-mark" />
          <p>Choose your game, pick your software and get back to playing.</p>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>How it works</h2>
        </div>
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step.title} className="step">
              <span className="step-num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Why Cheatless</h2>
        </div>
        <div className="perk-grid">
          {perks.map((perk, i) => (
            <div key={i} className="perk">
              <h3>{perk.title}</h3>
              <p>{perk.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Questions</h2>
        </div>
        <div className="faq">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cta">
          <div>
            <h2>Ready when you are</h2>
            <p>Join the Discord to hear first when new products go on sale.</p>
          </div>
          <div className="actions">
            {ACCOUNTS_ENABLED && (
              <Link className="btn btn-primary" href="/login?mode=signup">
                Create account
              </Link>
            )}
            <Link className={ACCOUNTS_ENABLED ? "btn btn-ghost" : "btn btn-primary"} href="/discord">
              Join the Discord
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

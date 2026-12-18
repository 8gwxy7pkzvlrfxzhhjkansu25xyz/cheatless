import Link from "next/link";
import Wordmark from "./components/Wordmark";
import { games, products } from "@/lib/products";
import { ACCOUNTS_ENABLED, DISCORD_INVITE_URL } from "@/lib/site";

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
  { title: "Secure checkout", text: "Payments run through Stripe. Your card details never touch this site." },
  { title: "Clear pricing", text: "The price is shown on every product, so there are no surprises at checkout." },
  { title: "One shop, three games", text: "CS2, Roblox and Rust live in one place, each with its own page." },
  { title: "Help in Discord", text: "Questions go to the Discord server, where you can ask before or after you buy." },
  { title: "News first in Discord", text: "New products and changes are announced in the Discord server first." },
  { title: "Simple on purpose", text: "Pick a game, pick a product, pay. No clutter in between." },
];

const gameInfo = {
  cs2: "Browse the products available for Counter-Strike 2.",
  roblox: "Browse the products available for Roblox.",
  rust: "Browse the products available for Rust.",
};

const checklist = [
  "Pick the game you play and open its page.",
  "Read the product description and check the price.",
  "Pay with a card through Stripe.",
  "Join the Discord if you have a question at any point.",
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
          <a className="btn btn-ghost" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
            Join the Discord
          </a>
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

      <section className="section sr">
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
              <Link key={p.id} href={`/shop/${p.game}`} className="feat-card spot">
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

      <section className="section sr">
        <div className="brand-panel">
          <Wordmark className="brand-mark" />
          <p>Choose your game, pick your software and get back to playing.</p>
        </div>
      </section>

      <section className="section sr">
        <div className="section-head">
          <div>
            <h2>Find your game</h2>
            <p className="sub">Each game has its own page, so you only see what applies to you.</p>
          </div>
        </div>
        <div className="game-rows">
          {games.map((game) => {
            const count = products.filter((p) => p.game === game.id).length;
            return (
              <Link key={game.id} href={`/shop/${game.id}`} className="game-row spot">
                <span className={`game-row-art art-${game.art}`} aria-hidden="true">
                  {game.short}
                </span>
                <span className="game-row-body">
                  <span className="game-row-name">{game.name}</span>
                  <span className="game-row-text">{gameInfo[game.id]}</span>
                </span>
                <span className="game-row-meta">
                  {count} {count === 1 ? "product" : "products"}
                </span>
                <span className="game-row-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="section sr">
        <div className="section-head">
          <h2>How it works</h2>
        </div>
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step.title} className="step spot">
              <span className="step-num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section sr">
        <div className="section-head">
          <h2>Why Cheatless</h2>
        </div>
        <div className="perk-grid">
          {perks.map((perk, i) => (
            <div key={i} className="perk spot">
              <h3>{perk.title}</h3>
              <p>{perk.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section sr">
        <div className="split">
          <div className="split-copy">
            <h2>Before you buy</h2>
            <p>Buying takes a minute. Here is what to expect.</p>
            <ul className="check-list">
              {checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="help-card spot">
            <h3>Need a hand?</h3>
            <p>The Discord server is the fastest way to get an answer from us.</p>
            <a className="btn btn-primary" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
              Open the Discord
            </a>
          </div>
        </div>
      </section>

      <section className="section sr">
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

      <section className="section sr">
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
            <a className={ACCOUNTS_ENABLED ? "btn btn-ghost" : "btn btn-primary"} href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
              Join the Discord
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

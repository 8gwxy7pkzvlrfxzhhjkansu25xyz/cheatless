import Link from "next/link";
import Wordmark from "./components/Wordmark";
import { games } from "@/lib/products";
import { ACCOUNTS_ENABLED } from "@/lib/site";

const trust = ["Secure checkout with Stripe", "Help in our Discord", "Updates posted first in Discord"];
const steps = [
  { title: "Choose your game", text: "Open the shop and pick the game you play to see what is available." },
  { title: "Pick a product", text: "Open a game to see its products, prices and what each one does." },
  { title: "Check out with Stripe", text: "Pay securely with Stripe. Your card details never touch this site." },
];
const perks = [
  { title: "Regular updates", text: "Keep your products up to date with fixes and improvements." },
  { title: "Fast setup", text: "Get started quickly with straightforward product access." },
  { title: "Support", text: "Get help through the Cheatless Discord community." },
  { title: "Secure payments", text: "Payments are handled securely by Stripe." },
  { title: "Documentation", text: "Guides and information are available for buyers." },
  { title: "Community", text: "Join the Discord for announcements and support." },
];
const faqs = [
  { q: "How do I buy a product?", a: "Open the shop, choose your game and pick a product. Checkout is handled by Stripe." },
  { q: "How do I get support?", a: "Join the Cheatless Discord and ask for help there." },
  { q: "How do I get my purchase?", a: "After checkout, follow the instructions shown for your purchase and account." },
];

export default function Home() {
  return (
    <main>
      <section className="hero"><div className="container"><Wordmark /><h1>Software for your games.</h1><p>Explore Cheatless products, choose your game, and get started.</p><div className="actions"><Link href="/shop">Browse shop</Link>{ACCOUNTS_ENABLED && <Link href="/login">Sign in</Link>}</div></div></section>
      <section className="section"><div className="container"><div className="section-heading"><span>Shop</span><h2>Choose your game</h2></div><div className="game-grid">{games.map((game) => <Link className="game-card" key={game.id} href={"/shop/" + game.id}><h3>{game.name}</h3><p>{game.blurb}</p></Link>)}</div></div></section>
      <section className="section"><div className="container"><div className="section-heading"><span>Why Cheatless</span><h2>Built around the community</h2></div><div className="perk-grid">{perks.map((perk) => <div className="perk" key={perk.title}><h3>{perk.title}</h3><p>{perk.text}</p></div>)}</div></div></section>
      <section className="section"><div className="container"><div className="section-heading"><span>How it works</span><h2>Simple from start to finish</h2></div><div className="steps">{steps.map((step, i) => <div className="step" key={step.title}><strong>{"0" + (i + 1)}</strong><h3>{step.title}</h3><p>{step.text}</p></div>)}</div></div></section>
      <section className="section"><div className="container"><div className="section-heading"><span>FAQ</span><h2>Common questions</h2></div><div className="faq-list">{faqs.map((faq) => <details key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}</div></div></section>
      <section className="section"><div className="container"><div className="trust-list">{trust.map((item) => <span key={item}>{item}</span>)}</div><Link href="/shop">View all products</Link></div></section>
    </main>
  );
}

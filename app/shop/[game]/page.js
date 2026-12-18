import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "../../components/ProductCard";
import { games, products } from "@/lib/products";
import { ACCOUNTS_ENABLED, DISCORD_INVITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return games.map((game) => ({ game: game.id }));
}

export async function generateMetadata({ params }) {
  const { game: id } = await params;
  const game = games.find((g) => g.id === id);
  return { title: game ? `${game.name} | Cheatless` : "Shop | Cheatless" };
}

export default async function GamePage({ params }) {
  const { game: id } = await params;
  const game = games.find((g) => g.id === id);
  if (!game) notFound();

  const list = products.filter((p) => p.game === game.id);

  return (
    <>
      <section className="section page-section">
        <div className="page-head reveal" style={{ "--i": 0 }}>
          <Link href="/shop" className="back-link">
            &larr; All games
          </Link>
          <h1>{game.name}</h1>
          <p>
            {list.length === 0
              ? `Products for ${game.name} are coming soon.`
              : `Pick a product for ${game.name}.`}
            {list.length > 0 && ACCOUNTS_ENABLED && " You'll need an account so your purchases are saved in one place."}
          </p>
        </div>
        {list.length === 0 && (
          <div className="soon-panel reveal" style={{ "--i": 1 }}>
            <h2>Coming soon</h2>
            <p>Join the Discord to hear first when {game.name} products go on sale.</p>
            <a className="btn btn-primary" href={DISCORD_INVITE_URL} target="_blank" rel="noopener noreferrer">
              Join the Discord
            </a>
          </div>
        )}
        <div className="shop-grid">
          {list.map((product, i) => (
            <ProductCard key={product.id} product={product} game={game} index={i + 1} />
          ))}
        </div>
      </section>
    </>
  );
}

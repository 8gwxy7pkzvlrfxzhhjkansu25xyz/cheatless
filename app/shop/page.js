import Link from "next/link";
import { games, gameStatus } from "@/lib/products";

export const metadata = {
  title: "Shop | Cheatless",
  description: "Choose a game to browse Cheatless products.",
};

export default function ShopPage() {
  return (
    <>
      <section className="section page-section">
        <div className="page-head page-head-center reveal" style={{ "--i": 0 }}>
          <h1>Browse categories</h1>
          <p>Pick a game. Products are coming soon.</p>
        </div>

        <div className="cat-grid">
          {games.map((game, i) => {
            return (
              <Link
                key={game.id}
                href={`/shop/${game.id}`}
                className={`cat-card art-${game.art} reveal`}
                style={{ "--i": i + 1 }}
              >
                <span className="cat-mark" aria-hidden="true">
                  {game.short.charAt(0)}
                </span>
                <span className="cat-info">
                  <span className="cat-name">{game.name}</span>
                  <span className="cat-meta">
                    {gameStatus(game.id)}
                  </span>
                </span>
                <span className="cat-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

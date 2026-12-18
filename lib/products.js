// Everything the shop shows comes from this file.
//
// The shop has one section per game (the `games` list). Each product belongs to a game
// through its `game` field.
//
// To put a product on sale:
//   1. Create the product and a one-time price in Stripe.
//   2. In Vercel, add an environment variable named by `priceEnv` below
//      and paste that price's ID (it starts with "price_") as the value.
//   3. Set `available: true` and fill in `priceLabel`, then redeploy.
//
export const games = [
  { id: "cs2", name: "Counter-Strike 2", short: "CS2", blurb: "Counter-Strike 2", art: "cs2" },
  { id: "roblox", name: "Roblox", short: "Roblox", blurb: "Roblox", art: "roblox" },
  { id: "rust", name: "Rust", short: "Rust", blurb: "Rust", art: "rust" },
];

// Products live here. While this list is empty every game shows "Coming soon".
// To add one, copy this shape into the list:
//   { id: "name-game", game: "cs2", name: "Name", tagline: "Short description",
//     priceLabel: "$00.00", available: true, priceEnv: "STRIPE_PRICE_NAME_GAME" }
export const products = [];

// Text shown on a game's card: "Coming soon" until it has at least one product.
export function gameStatus(gameId) {
  const count = products.filter((p) => p.game === gameId).length;
  return count === 0 ? "Coming soon" : `${count} ${count === 1 ? "product" : "products"}`;
}

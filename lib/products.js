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
// The names and descriptions below are placeholders. Replace them with the real ones.
export const games = [
  { id: "cs2", name: "Counter-Strike 2", short: "CS2", blurb: "Counter-Strike 2", art: "cs2" },
  { id: "roblox", name: "Roblox", short: "Roblox", blurb: "Roblox", art: "roblox" },
  { id: "rust", name: "Rust", short: "Rust", blurb: "Rust", art: "rust" },
];

export const products = [
  {
    id: "memesense-cs2",
    game: "cs2",
    name: "MemeSense",
    tagline: "A short description of MemeSense for CS2 will go here.",
    priceLabel: "Price soon",
    available: false,
    priceEnv: "STRIPE_PRICE_MEMESENSE_CS2",
  },
  {
    id: "midnight-cs2",
    game: "cs2",
    name: "Midnight",
    tagline: "A short description of Midnight for CS2 will go here.",
    priceLabel: "Price soon",
    available: false,
    priceEnv: "STRIPE_PRICE_MIDNIGHT_CS2",
  },
  {
    id: "memesense-roblox",
    game: "roblox",
    name: "MemeSense",
    tagline: "A short description of MemeSense for Roblox will go here.",
    priceLabel: "Price soon",
    available: false,
    priceEnv: "STRIPE_PRICE_MEMESENSE_ROBLOX",
  },
  {
    id: "midnight-roblox",
    game: "roblox",
    name: "Midnight",
    tagline: "A short description of Midnight for Roblox will go here.",
    priceLabel: "Price soon",
    available: false,
    priceEnv: "STRIPE_PRICE_MIDNIGHT_ROBLOX",
  },
  {
    id: "memesense-rust",
    game: "rust",
    name: "MemeSense",
    tagline: "A short description of MemeSense for Rust will go here.",
    priceLabel: "Price soon",
    available: false,
    priceEnv: "STRIPE_PRICE_MEMESENSE_RUST",
  },
  {
    id: "midnight-rust",
    game: "rust",
    name: "Midnight",
    tagline: "A short description of Midnight for Rust will go here.",
    priceLabel: "Price soon",
    available: false,
    priceEnv: "STRIPE_PRICE_MIDNIGHT_RUST",
  },
];

// Everything the shop shows comes from this file.
export const games = [
  { id: "cs2", name: "Counter-Strike 2", short: "CS2", blurb: "Counter-Strike 2", art: "cs2" },
  { id: "roblox", name: "Roblox", short: "Roblox", blurb: "Roblox", art: "roblox" },
  { id: "rust", name: "Rust", short: "Rust", blurb: "Rust", art: "rust" },
];

export const products = [
  { id: "memesense-cs2", game: "cs2", name: "MemeSense", tagline: "A short description of MemeSense for CS2 will go here.", priceLabel: "Price soon", available: false, priceEnv: "STRIPE_PRICE_MEMESENSE_CS2" },
  { id: "midnight-cs2", game: "cs2", name: "Midnight", tagline: "A short description of Midnight for CS2 will go here.", priceLabel: "Price soon", available: false, priceEnv: "STRIPE_PRICE_MIDNIGHT_CS2" },
  { id: "memesense-roblox", game: "roblox", name: "MemeSense", tagline: "A short description of MemeSense for Roblox will go here.", priceLabel: "Price soon", available: false, priceEnv: "STRIPE_PRICE_MEMESENSE_ROBLOX" },
];

export type GameCategory = "Crash" | "Slots" | "Cards" | "Fishing" | "Casual";

export type Game = {
  slug: string;
  title: string;
  category: GameCategory;
  image: string;
  short: string;
  description: string;
};

export const games: Game[] = [
  {
    slug: "aviator",
    title: "Aviator",
    category: "Crash",
    image: "/games/aviator.webp",
    short: "Fast rounds with a rising multiplier.",
    description:
      "A quick-round crash-style game: a plane takes off and a multiplier climbs until it flies away. Rounds are short, so set a time and spending limit before you start.",
  },
  {
    slug: "slots",
    title: "Slots",
    category: "Slots",
    image: "/games/slots.webp",
    short: "Classic reels and themed machines.",
    description:
      "Classic three-reel and modern themed slot machines with bright animations, paylines and bonus rounds. Each spin is independent; past results never predict the next one.",
  },
  {
    slug: "cards",
    title: "Cards",
    category: "Cards",
    image: "/games/cards.webp",
    short: "Popular card and table games.",
    description:
      "Popular card and table formats with a clean table layout, readable cards and simple controls designed for small screens.",
  },
  {
    slug: "fishing",
    title: "Fishing",
    category: "Fishing",
    image: "/games/fishing.webp",
    short: "Arcade-style underwater shooting.",
    description:
      "Arcade-style fishing games where you aim and fire at moving sea creatures. Colourful, action-packed and easy to pick up.",
  },
  {
    slug: "mini-games",
    title: "Mini Games",
    category: "Casual",
    image: "/games/mini-games.webp",
    short: "Quick, casual games for short breaks.",
    description:
      "Light, quick games with simple rules — ideal when you only have a few minutes to spare.",
  },
  {
    slug: "arcade",
    title: "Arcade",
    category: "Casual",
    image: "/games/arcade.webp",
    short: "Retro-inspired arcade action.",
    description:
      "Retro-inspired arcade titles with fast reactions, simple goals and colourful effects.",
  },
  {
    slug: "more-games",
    title: "More Games",
    category: "Casual",
    image: "/games/more-games.webp",
    short: "Dice, puzzles and other titles.",
    description:
      "Dice games, puzzles and other titles. The catalogue inside the app may change over time as games are added or removed.",
  },
];

export const homeGames = games.filter((g) => g.slug !== "arcade");
export const gameCategories: ("All" | GameCategory)[] = ["All", "Crash", "Slots", "Cards", "Fishing", "Casual"];

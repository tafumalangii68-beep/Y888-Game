export type Screenshot = {
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  alt: string;
};

/** Real screenshots of the Y888 app (processed by scripts/process-screenshots.mjs). */
export const screenshots: Record<"home" | "lobby" | "promotions" | "register" | "login", Screenshot> = {
  home: {
    src: "/screenshots/y888-app-home-screen.webp",
    width: 560,
    height: 844,
    title: "Home screen",
    caption:
      "The first thing you see after opening the app: a rotating banner, quick links to popular games and a row of categories like Fishing, Live and Sports.",
    alt: "Y888 app home screen with an Aviator banner, popular game shortcuts and game categories",
  },
  lobby: {
    src: "/screenshots/y888-app-game-lobby.webp",
    width: 560,
    height: 861,
    title: "Game lobby",
    caption: "Games are laid out as big tiles, grouped by type and provider. Tap any tile to open the game.",
    alt: "Y888 app game lobby showing slot, card, crash and sports game tiles",
  },
  promotions: {
    src: "/screenshots/y888-app-promotions.webp",
    width: 560,
    height: 858,
    title: "Promotions page",
    caption: "Current events and offers live here. They change often, so read the terms of each one before you take part.",
    alt: "Y888 app promotions page with event banners and wallet options",
  },
  register: {
    src: "/screenshots/y888-app-register.webp",
    width: 560,
    height: 848,
    title: "Registration",
    caption: "Sign up with a Pakistani (+92) phone number or an email address and set a password. You have to confirm you're over 18.",
    alt: "Y888 app registration screen with phone number or email field and password fields",
  },
  login: {
    src: "/screenshots/y888-app-login.webp",
    width: 560,
    height: 828,
    title: "Login",
    caption: "Log in with your phone number or email and password. There's also a code login option and a Forgot Password link.",
    alt: "Y888 app login screen with phone number or email field, password field and quick login options",
  },
};

export const allScreenshots = [screenshots.home, screenshots.lobby, screenshots.promotions, screenshots.register, screenshots.login];

export type Project = {
  /** URL path: /<slug> on the projects site */
  slug: string;
  name: string;
  blurb: string;
  //Development Status
  status: string;
  kind?: "Freelance" | "Client" | "Personal";
  /** Path under /public. 4:3 or wider; cropped to fill the top 60% of the tile. */
  image: string;
  imageAlt: string;
  /** Name of the env var (set in Vercel) holding that project's deployment URL, no trailing slash. */
  originEnv?: string; // proxied projects only
  href?: string;      // external projects, opens the live site directly
};

export const projects: Project[] = [
  {
    slug: "hermit",
    name: "hermit",
    blurb: "A unified infrastructure layer for tracking and indexing cross-chain bridge transactions across the Solana ecosystem.",
    status: "Live",
    kind: "Personal",
    image: "/projects/hermit.png",
    imageAlt: "Hermit cross-chain bridge transaction indexing dashboard.",
    originEnv: "HERMIT_ORIGIN",
  }, {
    slug: "lobster",
    name: "lobster",
    blurb: "A limit order book engine in Rust, with recorded benchmarks and a live order book.",
    status: "Live",
    kind: "Personal",
    image: "/projects/lobster.png",
    imageAlt: "Live depth chart from the lobster limit order book",
    originEnv: "LOBSTER_ORIGIN",
  }, {
    slug: "mantis",
    name: "mantis",
    blurb: "a Solana AMM with its own devnet token and faucet, built from scratch in Anchor.",
    status: "Live",
    kind: "Personal",
    image: "/projects/mantis.png",
    imageAlt: "a Solana AMM with its own devnet token and faucet, built from scratch in Anchor.",
    originEnv: "MANTIS_ORIGIN",
  }, {
    slug: "streamex-sdk",
    name: "streamex-sdk",
    blurb: "Unified realtime crypto streams for JavaScript applications, powered by Rust.",
    status: "Live",
    kind: "Personal",
    image: "/projects/streamex.png",
    imageAlt: "Realtime crypto price streams flowing into a JavaScript client",
    originEnv: "STREAMEX_ORIGIN",
  }, {
    slug: "wildboys-tribe",
    name: "Wildboys Tribe",
    blurb: "Marketing site for India's first nightlife and entertainment architects. Next.js, heavy motion, Supabase-backed blog.",
    status: "Live",
    kind: "Freelance",
    image: "/projects/wildboys.png",
    imageAlt: "Wildboys Tribe homepage with the headline 'We architect culture'",
    href: "https://wildboystribe.com",
  }
];
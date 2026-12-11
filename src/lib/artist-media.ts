import performance from "@/assets/performance.webp.asset.json";
import decks from "@/assets/decks.webp.asset.json";
import crowd from "@/assets/crowd.webp.asset.json";
export const media = { performance: performance.url, decks: decks.url, crowd: crowd.url };
export const gallery = [
  {
    src: media.performance,
    title: "Into the night",
    alt: "Concept image of an anonymous DJ facing an orange-lit concert crowd",
  },
  {
    src: media.decks,
    title: "At the controls",
    alt: "Concept image of hands at professional DJ equipment",
  },
  {
    src: media.crowd,
    title: "Collective energy",
    alt: "Concept image of a crowd beneath orange concert lights",
  },
];

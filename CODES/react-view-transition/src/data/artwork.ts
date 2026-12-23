import artworkImage from "@/assets/hero.png";

export const artwork = {
  id: "layers-in-motion",
  title: "Layers in Motion",
  collection: "Interface Studies 01",
  year: "2026",
  image: artworkImage,
  alt: "Two offset interface layers rendered as an isometric composition",
  description:
    "A study in continuity: one visual object keeps its identity while the surrounding interface changes shape, scale, and context.",
} as const;

export const artworkPath = `/gallery/${artwork.id}`;

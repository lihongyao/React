import { ViewTransition } from "react";
import { artwork } from "@/data/artwork";

type SharedArtworkProps = {
  variant: "thumbnail" | "detail";
};

const frameStyles = {
  thumbnail: "h-full min-h-[510px] max-[820px]:min-h-[min(105vw,520px)]",
  detail: "min-h-[min(58vw,64vh,620px)] rounded-md max-[520px]:min-h-[112vw] max-[520px]:before:w-[68vw]",
} as const;

const imageStyles = {
  thumbnail: "w-[min(45%,370px)] -rotate-4 group-hover:rotate-0 group-hover:scale-[1.04] max-[520px]:w-[min(55%,280px)]",
  detail: "w-[min(38vw,470px)] rotate-2 max-[520px]:w-[min(56vw,330px)]",
} as const;

export function SharedArtwork({ variant }: SharedArtworkProps) {
  return (
    <ViewTransition name={`artwork-${artwork.id}`}>
      <figure
        className={`group relative isolate grid w-full place-items-center overflow-hidden bg-[#e7e8e2] before:absolute before:-z-10 before:aspect-square before:w-[min(45%,370px)] before:rotate-[9deg] before:rounded-md before:bg-[#caff4a] before:content-[''] ${frameStyles[variant]}`}
      >
        <span className="absolute top-[22px] left-6 text-xs font-bold" aria-hidden="true">
          01
        </span>
        <img className={`h-auto drop-shadow-[0_22px_28px_rgba(23,26,24,0.22)] transition duration-500 ease-out ${imageStyles[variant]}`} src={artwork.image} alt={artwork.alt} />
        <span className="absolute -z-10 aspect-[1.9] w-[72%] rotate-[18deg] rounded-full border border-black/15" aria-hidden="true" />
        <span className="absolute -z-10 aspect-[1.7] w-[58%] -rotate-24 rounded-full border border-black/15" aria-hidden="true" />
      </figure>
    </ViewTransition>
  );
}

import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { SharedArtwork } from "@/components/SharedArtwork";
import { artwork, artworkPath } from "@/data/artwork";

export function GalleryPage() {
  return (
    <div className="mx-auto w-[calc(100%-40px)] max-w-[1240px] pt-[clamp(64px,9vw,112px)] pb-24 max-[520px]:w-[calc(100%-28px)] max-[520px]:pt-[58px]">
      <header className="grid grid-cols-[minmax(240px,1fr)_minmax(260px,0.7fr)] items-end gap-x-12 gap-y-4 max-[820px]:grid-cols-1">
        <p className="col-span-full text-xs leading-snug font-bold text-[#6d726e] uppercase">Selected experiments</p>
        <h1 className="text-[clamp(3.3rem,8vw,7rem)] leading-[0.9] font-extrabold">Gallery</h1>
        <p className="mb-1 max-w-[430px] text-base leading-relaxed text-[#5d625e]">Studies in shape, scale, and continuity for interfaces in motion.</p>
      </header>

      <div className="mt-[72px] flex justify-between border-t border-[#171a18] py-4 text-xs uppercase max-[520px]:mt-[50px]" aria-label="One artwork">
        <span>Index</span>
        <strong className="font-bold">01 / 01</strong>
      </div>

      <section className="mt-2.5" aria-label="Artwork list">
        <article className="grid min-h-[510px] grid-cols-[minmax(0,1.65fr)_minmax(280px,0.7fr)] overflow-hidden rounded-md border border-black/10 bg-white max-[820px]:grid-cols-1">
          <Link className="block min-w-0" to={artworkPath} aria-label={`View ${artwork.title}`}>
            <SharedArtwork variant="thumbnail" />
          </Link>

          <div className="flex min-w-0 flex-col p-[34px] max-[820px]:min-h-[310px] max-[520px]:min-h-[290px] max-[520px]:p-[26px]">
            <div>
              <p className="mb-3 text-xs font-semibold text-[#777c78] uppercase">{artwork.collection}</p>
              <h2 className="max-w-[310px] text-[clamp(2rem,4vw,3.7rem)] leading-[0.98] font-bold">{artwork.title}</h2>
            </div>
            <div className="mt-auto grid gap-2 border-t border-black/15 pt-8 text-xs font-semibold text-[#777c78] uppercase">
              <span>Interactive object</span>
              <span>{artwork.year}</span>
            </div>
            <Link
              className="mt-6 grid size-[50px] place-items-center rounded-full bg-[#171a18] text-[#f7f8f3] transition hover:rotate-[8deg] hover:bg-[#caff4a] hover:text-[#171a18]"
              to={artworkPath}
              aria-label={`Open ${artwork.title}`}
              title={`Open ${artwork.title}`}
            >
              <ArrowUpRight size={22} />
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
}

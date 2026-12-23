import { ArrowLeft, MoveUpRight } from "lucide-react";
import { Link, useParams } from "react-router";
import { SharedArtwork } from "@/components/SharedArtwork";
import { artwork } from "@/data/artwork";
import { NotFoundPage } from "@/pages/NotFoundPage";

export function ArtworkDetailPage() {
  const { artworkId } = useParams();

  if (artworkId !== artwork.id) {
    return <NotFoundPage />;
  }

  return (
    <article className="pt-7 pb-[92px] max-[520px]:pt-3.5">
      <div className="mx-auto mb-6 flex min-h-[52px] w-[calc(100%-40px)] max-w-[1240px] items-center justify-between text-xs font-semibold text-[#737874] uppercase max-[520px]:w-[calc(100%-28px)]">
        <Link
          className="group inline-flex items-center gap-2 text-[#171a18]"
          to="/gallery"
        >
          <ArrowLeft
            className="transition-transform group-hover:-translate-x-1"
            size={18}
            aria-hidden="true"
          />
          Back to gallery
        </Link>
        <span className="max-[520px]:hidden">Study 01 / 01</span>
      </div>

      <div className="relative mx-auto w-[calc(100%-40px)] max-w-[1240px] max-[520px]:w-[calc(100%-28px)]">
        <SharedArtwork variant="detail" />
      </div>

      <div className="mx-auto grid w-[calc(100%-40px)] max-w-[1240px] grid-cols-[minmax(260px,1.4fr)_minmax(300px,0.8fr)] gap-12 pt-12 max-[820px]:grid-cols-1 max-[820px]:gap-9 max-[520px]:w-[calc(100%-28px)]">
        <div>
          <p className="text-xs leading-snug font-bold text-[#6d726e] uppercase">
            {artwork.collection}
          </p>
          <h1 className="mt-3 max-w-[780px] text-[clamp(3.2rem,7vw,7rem)] leading-[0.9] font-extrabold">
            {artwork.title}
          </h1>
        </div>
        <div>
          <p className="text-[1.05rem] leading-relaxed text-[#4e534f]">
            {artwork.description}
          </p>
          <dl className="mt-[42px] border-t border-black/15">
            <div className="grid grid-cols-[90px_1fr] gap-[18px] border-b border-black/10 py-[13px] text-xs">
              <dt className="text-[#7a7f7b]">Type</dt>
              <dd className="m-0 font-semibold">Shared element</dd>
            </div>
            <div className="grid grid-cols-[90px_1fr] gap-[18px] border-b border-black/10 py-[13px] text-xs">
              <dt className="text-[#7a7f7b]">Year</dt>
              <dd className="m-0 font-semibold">{artwork.year}</dd>
            </div>
            <div className="grid grid-cols-[90px_1fr] gap-[18px] border-b border-black/10 py-[13px] text-xs">
              <dt className="text-[#7a7f7b]">Direction</dt>
              <dd className="m-0 flex items-center justify-between font-semibold">
                List to detail <MoveUpRight size={15} aria-hidden="true" />
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}

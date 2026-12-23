import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { artwork } from "@/data/artwork";

export function HomePage() {
  return (
    <div className="min-h-[calc(100vh-72px)] overflow-hidden max-[520px]:min-h-[calc(100svh-64px)]">
      <section className="relative isolate min-h-[calc(100vh-72px)] px-[clamp(20px,7vw,108px)] pt-[clamp(72px,12vh,132px)] pb-[68px] before:absolute before:top-[10%] before:right-[7%] before:-z-20 before:aspect-square before:w-[min(42vw,610px)] before:rotate-[7deg] before:rounded-md before:bg-[#caff4a] before:content-[''] max-[820px]:flex max-[820px]:min-h-[calc(100svh-72px)] max-[820px]:flex-col max-[820px]:pt-16 max-[820px]:pb-[84px] max-[820px]:before:top-auto max-[820px]:before:right-[-12vw] max-[820px]:before:bottom-[4%] max-[820px]:before:w-[min(72vw,440px)] max-[520px]:min-h-[calc(100svh-64px)] max-[520px]:px-3.5">
        <img
          className="absolute top-1/2 right-[12%] -z-10 w-[min(31vw,430px)] translate-y-[-50%] rotate-[7deg] drop-shadow-[0_28px_28px_rgba(23,26,24,0.18)] max-[820px]:top-auto max-[820px]:right-[3vw] max-[820px]:bottom-[7%] max-[820px]:w-[min(50vw,300px)] max-[820px]:translate-y-0"
          src={artwork.image}
          alt=""
          aria-hidden="true"
        />
        <div className="w-[min(760px,69vw)] max-[820px]:w-full">
          <p className="text-xs leading-snug font-bold text-[#6d726e] uppercase">Digital motion study / 01</p>
          <h1 className="my-[14px] max-w-[760px] text-[clamp(4.2rem,10vw,9rem)] leading-[0.86] font-extrabold max-[820px]:text-[clamp(4rem,20vw,7rem)] max-[520px]:text-[clamp(3.7rem,22vw,6rem)]">
            Motion Lab
          </h1>
          <p className="max-w-[560px] text-[clamp(1.05rem,1.5vw,1.3rem)] leading-relaxed text-[#555a56] max-[520px]:max-w-[88%] max-[520px]:text-base">
            A small collection of interface objects designed to remain familiar while everything around them changes.
          </p>
          <Link
            className="mt-[34px] inline-flex min-h-[50px] items-center gap-[18px] rounded-sm border border-[#171a18] bg-[#171a18] px-[22px] text-sm font-bold text-[#f7f8f3] transition hover:-translate-y-0.5 hover:bg-[#caff4a] hover:text-[#171a18]"
            to="/gallery"
          >
            Enter the gallery
            <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>

        <div
          className="absolute right-[clamp(20px,4vw,64px)] bottom-[26px] left-[clamp(20px,4vw,64px)] flex justify-between border-t border-black/15 pt-[18px] text-[0.68rem] font-bold text-[#777c78] uppercase max-[520px]:right-3.5 max-[520px]:left-3.5"
          aria-hidden="true"
        >
          <span>React 19.3</span>
          <span className="max-[820px]:hidden">Router 8.5</span>
          <span>View Transitions</span>
        </div>
      </section>
    </div>
  );
}

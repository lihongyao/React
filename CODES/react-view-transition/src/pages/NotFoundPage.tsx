import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";

export function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-72px)] w-[calc(100%-40px)] max-w-[1240px] flex-col items-start justify-center py-20 max-[520px]:min-h-[calc(100svh-64px)] max-[520px]:w-[calc(100%-28px)]">
      <p className="text-xs leading-snug font-bold text-[#6d726e] uppercase">
        404 / Missing frame
      </p>
      <h1 className="mt-4 max-w-[760px] text-[clamp(3rem,8vw,7rem)] leading-[0.95] font-extrabold">
        This page moved out of view.
      </h1>
      <Link
        className="mt-[34px] inline-flex min-h-[50px] items-center gap-[18px] rounded-sm border border-[#171a18] bg-[#171a18] px-[22px] text-sm font-bold text-[#f7f8f3] transition hover:-translate-y-0.5 hover:bg-[#caff4a] hover:text-[#171a18]"
        to="/"
      >
        <ArrowLeft size={19} aria-hidden="true" />
        Return home
      </Link>
    </section>
  );
}

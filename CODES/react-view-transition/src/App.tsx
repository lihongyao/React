import { ArrowUpRight, Layers3 } from "lucide-react";
import { useLayoutEffect } from "react";
import { NavLink, Outlet, Route, Routes, useLocation } from "react-router";
import { ArtworkDetailPage } from "@/pages/ArtworkDetailPage";
import { GalleryPage } from "@/pages/GalleryPage";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

function AppLayout() {
  return (
    <div className="min-h-screen bg-[#f3f4ef] text-[#171a18]">
      <ScrollToTop />
      <header className="relative z-20 grid h-[72px] grid-cols-[1fr_auto_1fr] items-center border-b border-black/15 bg-[#f3f4ef]/90 px-[clamp(20px,4vw,64px)] backdrop-blur-xl max-[820px]:grid-cols-[1fr_auto] max-[520px]:h-16">
        <NavLink
          className="inline-flex w-max items-center gap-2.5 text-[0.92rem] font-bold"
          to="/"
          aria-label="Motion Lab home"
        >
          <span
            className="grid size-8 place-items-center rounded-full bg-[#171a18] text-[#f7f8f3]"
            aria-hidden="true"
          >
            <Layers3 size={18} strokeWidth={2.25} />
          </span>
          <span>Motion Lab</span>
        </NavLink>

        <nav
          className="flex items-center gap-7 max-[820px]:hidden"
          aria-label="Primary navigation"
        >
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `border-b-2 px-0 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-[#171a18] text-[#171a18]"
                  : "border-transparent text-[#6a6f6b] hover:border-[#171a18] hover:text-[#171a18]"
              }`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/gallery"
            className={({ isActive }) =>
              `border-b-2 px-0 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-[#171a18] text-[#171a18]"
                  : "border-transparent text-[#6a6f6b] hover:border-[#171a18] hover:text-[#171a18]"
              }`
            }
          >
            Gallery
          </NavLink>
        </nav>

        <NavLink
          className="grid size-[38px] place-items-center justify-self-end rounded-full bg-[#171a18] text-[#f7f8f3] transition hover:rotate-[8deg] hover:bg-[#caff4a] hover:text-[#171a18]"
          to="/gallery"
          aria-label="Open the transition gallery"
          title="Open gallery"
        >
          <ArrowUpRight size={18} />
        </NavLink>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="gallery/:artworkId" element={<ArtworkDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

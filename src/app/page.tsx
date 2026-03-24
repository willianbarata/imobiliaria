import HeroCinematic from "@/components/HeroCinematic";
import FeaturedPropertiesHorizontal from "@/components/FeaturedPropertiesHorizontal";
import AboutExperience from "@/components/AboutExperience";
import Gallery from "@/components/Gallery";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <main className="bg-ink text-sand">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-50 focus:rounded-full focus:bg-sand focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>

      <HeroCinematic />

      <div id="content" className="relative">
        <FeaturedPropertiesHorizontal />
        <AboutExperience />
        <Gallery />
        <CTA />

        <footer className="px-6 pb-10 pt-16 text-sm text-dune/80">
          <div className="mx-auto max-w-6xl border-t border-white/10 pt-6">
            {new Date().getFullYear()} © Imobiliária — Luxury Estates
          </div>
        </footer>
      </div>
    </main>
  );
}
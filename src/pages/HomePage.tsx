import { AboutBlocks } from "../components/AboutBlocks";
import { Brands } from "../components/Brands";
import { ContactForm } from "../components/ContactForm";
import { Hero } from "../components/Hero";
import { Presence } from "../components/Presence";
import { ProductGallery } from "../components/ProductGallery";
import { Stats } from "../components/Stats";
import { Timeline } from "../components/Story";
import { ASSETS } from "../data/content";
import { ScrollExpandMedia } from "../lib/motion";
import { useEffect } from "react";

function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      const el = document.querySelector('meta[name="description"]');
      if (el) el.setAttribute("content", description);
    }
  }, [title, description]);
}

export function HomePage() {
  usePageMeta(
    "Grupo Alvim Fast Food Holding",
    "Grupo Alvim: especialistas em operar franquias de fast food que geram grandes experiências. Mais de 20 restaurantes no Brasil."
  );

  return (
    <>
      <Hero />
      <Stats />

      <ScrollExpandMedia
        src={ASSETS.photos.heroAlt}
        alt="Unidade Burger King operada pelo Grupo Alvim"
        caption="Operação de excelência, do balcão à expansão."
      />

      <Brands />
      <ProductGallery />
      <AboutBlocks />
      <Timeline />
      <Presence />
      <ContactForm />
    </>
  );
}

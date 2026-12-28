"use client";

import { BTN, LINK, WRAP } from "@/components/ui/base";
import { LogoPlanes } from "@/components/ui/logo-planes";
import { useLang } from "@/contexts/LanguageContext";

export function Hero() {
  const { t } = useLang();
  const { hero } = t;

  return (
    <section className="relative overflow-hidden min-h-[100svh] flex flex-col md:block">
      <div className={`${WRAP} w-full relative z-10 pt-28 md:pt-16 md:min-h-[100svh] md:flex md:items-center`}>
        <div className="md:max-w-[400px] lg:max-w-[540px] xl:max-w-[600px]">
          <h1 className="font-semibold text-white tracking-[-0.04em] leading-[0.98] text-balance text-[2.75rem] sm:text-6xl md:text-[3.5rem] lg:text-[4.5rem] xl:text-[5.25rem] mb-6">
            {hero.title}
          </h1>
          <p className="text-pretty text-[#b8b0a7] text-lg xl:text-xl leading-relaxed max-w-[34ch] mb-9">{hero.subtitle}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
            <a href="#contacto" className={BTN}>
              {hero.cta}
            </a>
            <a href="#proyectos" className={LINK}>
              {hero.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
      <LogoPlanes className="relative mt-10 -mr-10 ml-auto w-[112%] max-w-none md:absolute md:m-0 md:w-[72vw] xl:w-[max(860px,68vw)] md:top-[max(12vh,calc(100svh-62vw))] md:left-[46vw]" />
    </section>
  );
}

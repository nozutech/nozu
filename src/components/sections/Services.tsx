"use client";

import { H2, WRAP } from "@/components/ui/base";
import { useLang } from "@/contexts/LanguageContext";

// Mismo orden que services.items en translations.ts
const TAGS = [
  ["n8n", "Python", "Webhooks", "Make"],
  ["FastAPI", "PostgreSQL", "Next.js", "Railway"],
  ["Next.js", "Astro", "TypeScript", "Cloudflare"],
];

export function Services() {
  const { t } = useLang();
  const { services } = t;

  return (
    <section
      id="servicios"
      className="bg-[#e8e3dc] text-[#0d0d0d] py-24 md:py-32 selection:bg-[#0d0d0d] selection:text-[#e8e3dc]"
    >
      <div className={WRAP}>
        <H2 tone="text-[#0d0d0d]" className="mb-12 md:mb-16">
          {services.title}
        </H2>
        {services.items.map((service, i) => (
          <div key={service.title} className="grid md:grid-cols-12 gap-x-8 gap-y-4 py-8 md:py-10 border-t border-[#0d0d0d]/20">
            <h3 className="md:col-span-6 text-[1.75rem] md:text-[2.5rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance">
              {service.title}
            </h3>
            <div className="md:col-span-6 md:pt-1.5">
              <p className="text-lg font-semibold mb-2">{service.subtitle}</p>
              <p className="text-[#3a3631] text-base leading-relaxed max-w-[58ch]">
                {service.description} {service.detail}
              </p>
              <p className="mt-4 text-sm text-[#5b554e]">{TAGS[i].join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

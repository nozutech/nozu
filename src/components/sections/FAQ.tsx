"use client";

import { FOCUS, H2, WRAP } from "@/components/ui/base";
import { useLang } from "@/contexts/LanguageContext";

export function FAQ() {
  const { t } = useLang();
  const { faq } = t;

  return (
    <section className="py-24 md:py-32 border-t border-white/10">
      <div className={`${WRAP} grid md:grid-cols-12 gap-8`}>
        <H2 className="md:col-span-5">{faq.title}</H2>
        <div className="md:col-span-7">
          {faq.items.map((item, i) => (
            <details key={i} open={i === 0} className="group border-b border-white/10 first:border-t">
              <summary
                className={`flex items-center justify-between gap-6 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-[17px] font-medium text-[#e8e3dc] hover:text-white ${FOCUS}`}
              >
                {item.q}
                <svg
                  aria-hidden
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  className="shrink-0 text-[#8f8881] group-open:rotate-180 transition-transform"
                >
                  <path d="M2 4.5 7 9.5 12 4.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
                </svg>
              </summary>
              <p className="pb-6 text-[#a09890] text-[15px] leading-relaxed max-w-[62ch]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

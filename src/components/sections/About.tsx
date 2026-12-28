"use client";

import { H2, LINK, WRAP } from "@/components/ui/base";
import { useLang } from "@/contexts/LanguageContext";

export function About() {
  const { t } = useLang();
  const { about } = t;

  return (
    <section id="sobre-mi" className="py-24 md:py-32 border-t border-white/10">
      <div className={`${WRAP} grid md:grid-cols-12 gap-12 md:gap-8`}>
        <div className="md:col-span-7">
          <H2 className="mb-8">{about.title}</H2>
          <div className="space-y-4 text-[#b8b0a7] text-[17px] leading-relaxed max-w-[54ch]">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <a href="https://github.com/nozutech" target="_blank" rel="noopener noreferrer" className={`${LINK} mt-6`}>
            GitHub
          </a>
        </div>
        <dl className="md:col-span-5 md:pt-2 self-start">
          {about.stack.map(({ label, value }) => (
            <div key={label} className="py-3.5 border-b border-white/10 first:border-t">
              <dt className="text-[#8f8881] text-sm mb-0.5">{label}</dt>
              <dd className="text-[#e8e3dc] text-[15px]">{value.split(" · ").join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { BTN, FOCUS, WRAP } from "@/components/ui/base";
import { useLang } from "@/contexts/LanguageContext";

type LabMeta = {
  icon: string;
  image: string;
  tags: string[];
  download: string;
  github: string;
  install: string;
};

// Mismo orden que lab.items en translations.ts. Imágenes en 4:3
const labMeta: LabMeta[] = [
  {
    icon: "/images/lab-static-terminal-icon.png",
    image: "/images/lab-static-terminal.webp",
    tags: ["Tauri", "Rust", "React", "TypeScript", "GPL-3.0"],
    download: "https://github.com/nozutech/static-terminal/releases/latest",
    github: "https://github.com/nozutech/static-terminal",
    install: "https://github.com/nozutech/static-terminal#macos-and-unsigned-builds",
  },
];

const TEXT_LINK = `text-[#e8e3dc] underline underline-offset-4 decoration-white/25 hover:decoration-[#f97316] transition-colors ${FOCUS}`;

export function Lab() {
  const { t } = useLang();
  const { lab } = t;

  return (
    <div className={`${WRAP} pt-28 md:pt-36 pb-24 md:pb-32`}>
      <header className="mb-12 md:mb-16">
        <h1 className="text-[2.75rem] sm:text-6xl md:text-[5.25rem] font-semibold tracking-[-0.04em] leading-[0.98] text-white mb-5">
          {lab.title}
        </h1>
        <p className="text-lg md:text-xl leading-relaxed text-[#b8b0a7] max-w-[44ch] text-pretty">{lab.intro}</p>
      </header>

      <div>
        {lab.items.map((item, i) => {
          const meta = labMeta[i];
          return (
            <article
              key={item.title}
              className="grid gap-7 md:grid-cols-2 md:gap-8 lg:gap-12 md:items-start py-10 md:py-12 border-t border-white/15"
            >
              <img
                src={meta.image}
                alt={item.imageAlt}
                width={1040}
                height={780}
                className="block w-full h-auto aspect-[4/3] object-cover object-left-top rounded-xl border border-white/10 bg-[#161718]"
              />

              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <img src={meta.icon} alt="" width={160} height={104} className="w-10 h-auto" />
                  <h2 className="text-[1.75rem] md:text-[2rem] leading-tight font-semibold tracking-[-0.03em] text-white">{item.title}</h2>
                </div>
                <p className="text-lg leading-snug font-medium text-[#e8e3dc] mb-4 text-pretty">{item.tagline}</p>
                <div className="space-y-3 text-[15px] leading-relaxed text-[#a09890] mb-5">
                  {item.text.map((paragraph) => (
                    <p key={paragraph} className="text-pretty">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <p className="text-sm text-[#8f8881] mb-7">{meta.tags.join(", ")}</p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-3">
                  <a
                    href={meta.download}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={BTN}
                  >
                    <Download aria-hidden size={17} strokeWidth={2.25} />
                    {item.download}
                  </a>
                  <a
                    href={meta.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 min-h-12 text-[15px] font-medium ${TEXT_LINK}`}
                  >
                    {lab.code}
                    <ArrowUpRight aria-hidden size={15} strokeWidth={2} />
                  </a>
                </div>
                <p className="text-sm leading-relaxed text-[#8f8881]">
                  {item.note}{" "}
                  <a href={meta.install} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                    {item.noteLink}
                  </a>
                  .
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <p className="pt-10 border-t border-white/15 text-base text-[#a09890]">
        {lab.business}{" "}
        <Link href="/#proyectos" className={TEXT_LINK}>
          {lab.businessLink}
        </Link>
        .
      </p>
    </div>
  );
}

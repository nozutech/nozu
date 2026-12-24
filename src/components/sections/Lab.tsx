"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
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

const FOCUS_RING = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316]";
const TEXT_LINK = `text-[#e8e3dc] hover:text-white underline decoration-white/25 hover:decoration-white/70 underline-offset-4 transition-colors rounded-sm ${FOCUS_RING}`;

export function Lab() {
  const { t } = useLang();
  const { lab } = t;

  return (
    <div className="max-w-5xl mx-auto px-6 pt-28 md:pt-32 pb-20">
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h1 className="text-5xl md:text-6xl font-bold tracking-[-0.03em] leading-none text-white mb-4">{lab.title}</h1>
        <p className="text-base md:text-lg leading-relaxed text-[#a09890] max-w-[56ch] text-pretty">{lab.intro}</p>
      </motion.header>

      <div>
        {lab.items.map((item, i) => {
          const meta = labMeta[i];
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="grid gap-7 md:grid-cols-2 md:gap-8 lg:gap-12 md:items-start py-10 md:py-12 border-t border-white/[0.07]"
            >
              <img
                src={meta.image}
                alt={item.imageAlt}
                width={1040}
                height={780}
                className="block w-full h-auto aspect-[4/3] object-cover object-left-top rounded-xl border border-white/[0.1] bg-[#161718]"
              />

              <div>
                <div className="flex items-center gap-3 mb-2.5">
                  <img src={meta.icon} alt="" width={160} height={104} className="w-10 h-auto" />
                  <h2 className="text-2xl font-bold tracking-[-0.02em] text-white">{item.title}</h2>
                </div>
                <p className="text-base leading-snug text-[#e8e3dc] mb-4 text-pretty">{item.tagline}</p>
                <div className="space-y-3 text-[15px] leading-relaxed text-[#a09890] mb-5">
                  {item.text.map((paragraph) => (
                    <p key={paragraph} className="text-pretty">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <ul className="flex flex-wrap gap-1.5 mb-6">
                  {meta.tags.map((tag) => (
                    <li
                      key={tag}
                      className="px-2 py-0.5 rounded-md text-[11px] font-mono text-[#958e87] bg-white/[0.025] border border-white/[0.07]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-3">
                  <a
                    href={meta.download}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-sm text-white bg-white/[0.05] border border-white/[0.14] hover:border-[#f97316] hover:bg-[#f97316]/10 transition-colors ${FOCUS_RING}`}
                  >
                    <Download aria-hidden size={16} strokeWidth={2.25} className="text-[#f97316]" />
                    {item.download}
                  </a>
                  <a
                    href={meta.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-1 py-2 text-sm font-medium ${TEXT_LINK}`}
                  >
                    {lab.code}
                    <ArrowUpRight aria-hidden size={15} strokeWidth={2} />
                  </a>
                </div>
                <p className="text-[13px] leading-relaxed text-[#8f8881]">
                  {item.note}{" "}
                  <a href={meta.install} target="_blank" rel="noopener noreferrer" className={TEXT_LINK}>
                    {item.noteLink}
                  </a>
                  .
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>

      <p className="pt-10 border-t border-white/[0.07] text-base text-[#a09890]">
        {lab.business}{" "}
        <Link href="/#proyectos" className={TEXT_LINK}>
          {lab.businessLink}
        </Link>
        .
      </p>
    </div>
  );
}

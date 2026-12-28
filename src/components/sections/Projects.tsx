"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { H2, WRAP } from "@/components/ui/base";
import { useLang } from "@/contexts/LanguageContext";

type ProjectMeta = {
  tags: string[];
  github: string | null;
  demo: string | null;
  video: string | null;
  image: string | null;
  live: boolean;
  isDemo?: true;
  brand?: true;
  fit?: "contain";
};

const projectsMeta: ProjectMeta[] = [
  {
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Docker"],
    github: null,
    demo: "https://demo.nozutech.dev",
    video: "/videos/agenda-demo.mp4",
    image: "/images/project-agenda.webp",
    live: true,
    isDemo: true,
    brand: true,
  },
  {
    tags: ["Next.js", "TypeScript", "Tailwind", "Cloudflare Pages", "Workers", "SEO"],
    github: null,
    demo: "https://absolutoreformasyproyectos.com",
    video: null,
    image: "/images/project-absoluto-reformas.png",
    live: true,
    fit: "contain",
  },
  {
    tags: ["n8n", "JavaScript", "BOE API", "RSS", "Telegram", "MIT"],
    github: "https://github.com/nozutech/convenios-al-dia",
    demo: null,
    video: null,
    image: "/images/project-convenios.png",
    live: true,
  },
  {
    tags: ["Node.js", "Express", "SQLite", "Google Wallet", "Docker", "AGPL-3.0"],
    github: "https://github.com/nozutech/theusual",
    demo: null,
    video: null,
    image: "/images/project-theusual.png",
    live: false,
    brand: true,
    fit: "contain",
  },
  {
    tags: ["Node.js", "Express", "Apple Wallet", "Google Wallet", "APNs", "PWA", "Railway", "SQLite"],
    github: "https://github.com/nozutech/loyalty-wallet",
    demo: null,
    video: null,
    image: "/images/project-loyalty-wallet.png",
    live: false,
  },
  {
    tags: ["FastAPI", "Groq AI", "n8n", "PostgreSQL", "Docker", "Fly.io"],
    github: "https://github.com/nozutech/threadbot",
    demo: null,
    video: "/videos/threadbot-demo.mp4",
    image: null,
    live: false,
  },
  {
    tags: ["Astro", "TypeScript", "CSS", "Vercel"],
    github: "https://github.com/nozutech/syn924-artist-portfolio",
    demo: null,
    video: null,
    image: "/images/project-artist-portfolio.png",
    live: false,
  },
  {
    tags: ["Next.js", "Supabase", "TypeScript", "Tailwind", "Vercel"],
    github: null,
    demo: null,
    video: null,
    image: "/images/project-client-portal.png",
    live: true,
    fit: "contain",
  },
];

// Las capturas muy anchas se ven enteras; el resto llena el marco
const imageFit = (meta: ProjectMeta) =>
  meta.fit === "contain" ? "object-contain p-3" : "object-cover object-top";

const FOCUS_RING =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316] rounded-sm";

function Status({ label, live }: { label: string; live: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-sm ${live ? "text-[#f3a46b]" : "text-[#a09890]"}`}>
      <span aria-hidden className={`size-[7px] rounded-full ${live ? "bg-[#f97316]" : "bg-[#5a5550]"}`} />
      {label}
    </span>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return <p className="text-sm text-[#8f8881]">{tags.join(", ")}</p>;
}

// El logo delante del nombre, como en la cabecera: es un producto de NozuTech
function BrandMark({ className }: { className: string }) {
  return <img src="/nozutech-logo.svg" alt="" className={`inline-block ${className}`} />;
}

// Se descarga y se reproduce solo mientras se ve. Con «reducir movimiento», se pone en marcha a mano
function ProjectVideo({ src, poster, title }: { src: string; poster: string | null; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.controls = !!reduceMotion;
    if (reduceMotion) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.play().catch(() => {});
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduceMotion]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster ?? undefined}
      preload="none"
      muted
      loop
      playsInline
      aria-label={title}
      className="absolute inset-0 h-full w-full object-cover object-top"
    />
  );
}

function Links({ meta, code, liveDemo }: { meta: ProjectMeta; code: string; liveDemo: string }) {
  if (!meta.github && !meta.demo) return null;
  return (
    <div className="flex items-center gap-6">
      {meta.demo && (
        <a
          href={meta.demo}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1 text-sm font-medium text-[#f97316] hover:text-[#fb923c] border-b border-[#f97316]/40 hover:border-[#fb923c] pb-0.5 transition-colors ${FOCUS_RING}`}
        >
          {liveDemo}
          <ArrowUpRight aria-hidden size={15} strokeWidth={2} />
        </a>
      )}
      {meta.github && (
        <a
          href={meta.github}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 text-sm font-medium text-[#e8e3dc] hover:text-white border-b border-white/20 hover:border-white/60 pb-0.5 transition-colors ${FOCUS_RING}`}
        >
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          {code}
          <ArrowUpRight aria-hidden size={15} strokeWidth={2} />
        </a>
      )}
    </div>
  );
}

export function Projects() {
  const { t } = useLang();
  const { projects } = t;
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hoverTimer = useRef<number | null>(null);
  const total = projects.items.length;

  useEffect(() => {
    return () => {
      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    };
  }, []);

  const clearHover = () => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };

  // Solo con el visor (escritorio y ratón). La espera evita cambiar de proyecto al cruzar filas en diagonal
  const hoverIn = (i: number) => {
    if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return;
    clearHover();
    hoverTimer.current = window.setTimeout(() => setActive(i), 120);
  };

  const select = (i: number) => {
    clearHover();
    setActive(i);
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    // En móvil, al cerrarse la fila de arriba la pulsada sube: la devolvemos a la vista
    requestAnimationFrame(() => {
      const el = rowRefs.current[i];
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top < 72) window.scrollBy({ top: top - 80, behavior: reduceMotion ? "auto" : "smooth" });
    });
  };

  const onListKey = (e: KeyboardEvent<HTMLOListElement>) => {
    const current = rowRefs.current.findIndex((el) => el === document.activeElement);
    if (current === -1) return;
    let next = -1;
    if (e.key === "ArrowDown") next = Math.min(current + 1, total - 1);
    if (e.key === "ArrowUp") next = Math.max(current - 1, 0);
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = total - 1;
    if (next === -1) return;
    e.preventDefault();
    rowRefs.current[next]?.focus();
  };

  const current = projects.items[active];
  const currentMeta = projectsMeta[active];

  return (
    <section id="proyectos" className="py-24 md:py-32">
      <div className={WRAP}>
        <H2 className="mb-12">{projects.title}</H2>

        <div className="lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start">
          <ol className="lg:col-span-5 border-t border-white/[0.07]" onKeyDown={onListKey}>
            {projects.items.map((project, i) => {
              const meta = projectsMeta[i];
              const isActive = i === active;
              return (
                <li key={project.title} className="relative border-b border-white/[0.07]">
                  <button
                    ref={(el) => {
                      rowRefs.current[i] = el;
                    }}
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={`proyectos-visor proyecto-${i}`}
                    onClick={() => select(i)}
                    onFocus={(e) => {
                      if (e.currentTarget.matches(":focus-visible")) setActive(i);
                    }}
                    onMouseEnter={() => hoverIn(i)}
                    onMouseLeave={clearHover}
                    className={`group block w-full py-4 text-left cursor-pointer ${FOCUS_RING}`}
                  >
                    <span className="min-w-0">
                      <span className="flex items-baseline justify-between gap-3">
                        <span
                          className={`text-[19px] font-semibold tracking-[-0.01em] transition-colors ${
                            isActive ? "text-white" : "text-[#d8d2ca] group-hover:text-white"
                          }`}
                        >
                          {meta.brand && <BrandMark className="size-5 mr-[9px] align-[-3px]" />}
                          {project.title}
                        </span>
                        <span
                          className={`hidden lg:inline shrink-0 text-[13px] transition-colors ${
                            isActive ? "text-[#f97316]" : "text-[#857e77]"
                          }`}
                        >
                          {project.kind}
                        </span>
                      </span>
                      <span
                        className={`block text-[13px] mt-1 transition-colors ${
                          isActive ? "text-[#a09890]" : "text-[#857e77]"
                        }`}
                      >
                        {project.subtitle}
                      </span>
                    </span>
                  </button>

                  {/* Móvil y tablet: el proyecto se abre debajo de su fila */}
                  <div id={`proyecto-${i}`} hidden={!isActive} className="lg:hidden pb-7">
                    {isActive && (
                      <>
                        <div className="relative aspect-[16/10] mb-4 rounded-xl overflow-hidden border border-white/[0.07] bg-[#121212]">
                          {meta.video ? (
                            <ProjectVideo src={meta.video} poster={meta.image} title={project.title} />
                          ) : (
                            meta.image && (
                              <img
                                src={meta.image}
                                alt={project.title}
                                decoding="async"
                                className={`absolute inset-0 h-full w-full ${imageFit(meta)}`}
                              />
                            )
                          )}
                        </div>
                        <div className="mb-3">
                          <Status label={project.status} live={meta.live} />
                        </div>
                        <p className="text-[15px] leading-relaxed text-[#a09890] mb-4">{project.description}</p>
                        <div className="mb-5">
                          <Tags tags={meta.tags} />
                        </div>
                        <Links
                          meta={meta}
                          code={projects.code}
                          liveDemo={meta.isDemo ? projects.tryDemo : projects.liveDemo}
                        />
                      </>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Escritorio: visor fijo junto a la lista */}
          <div id="proyectos-visor" className="hidden lg:block lg:col-span-7">
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.07] bg-[#121212]">
              {projects.items.map((project, i) => {
                const meta = projectsMeta[i];
                const isActive = i === active;
                if (meta.video) {
                  return isActive ? (
                    <ProjectVideo key={project.title} src={meta.video} poster={meta.image} title={project.title} />
                  ) : null;
                }
                if (!meta.image) return null;
                return (
                  <img
                    key={project.title}
                    src={meta.image}
                    alt={isActive ? project.title : ""}
                    aria-hidden={!isActive}
                    decoding="async"
                    className={`absolute inset-0 h-full w-full ${imageFit(meta)} transition-opacity duration-300 ease-out ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />
                );
              })}
            </div>

            <motion.div
              key={active}
              initial={reduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-4 mt-6 mb-3">
                <Status label={current.status} live={currentMeta.live} />
                <span className="text-sm text-[#8f8881]">{current.kind}</span>
              </div>
              <h3 className="text-[26px] font-bold tracking-[-0.02em] text-white mb-3">
                {currentMeta.brand && <BrandMark className="size-7 mr-[11px] align-[-4px]" />}
                {current.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#a09890] mb-3 max-w-[62ch]">{current.description}</p>
              <p className="text-sm leading-relaxed text-[#8f8881] mb-5 max-w-[62ch]">{current.detail}</p>
              <div className="mb-6">
                <Tags tags={currentMeta.tags} />
              </div>
              <Links
                meta={currentMeta}
                code={projects.code}
                liveDemo={currentMeta.isDemo ? projects.tryDemo : projects.liveDemo}
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

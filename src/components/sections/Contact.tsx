"use client";

import type { MouseEvent } from "react";
import { FOCUS_DARK, H2, WRAP } from "@/components/ui/base";
import { useLang } from "@/contexts/LanguageContext";

const LINK_DARK = `underline underline-offset-[6px] decoration-2 decoration-[#0d0d0d]/30 hover:decoration-[#0d0d0d] transition-colors ${FOCUS_DARK}`;

export function Contact() {
  const { t } = useLang();
  const { contact } = t;

  // En el ordenador se abre Gmail; en el móvil, la app de correo
  function handleEmail(e: MouseEvent) {
    if (/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) return;
    e.preventDefault();
    window.open(`https://mail.google.com/mail/?view=cm&to=jotadev@nozutech.dev&su=${contact.emailSubject}`, "_blank");
  }

  return (
    <section
      id="contacto"
      className="py-24 md:py-32 bg-[#f97316] text-[#0d0d0d] selection:bg-[#0d0d0d] selection:text-[#e8e3dc]"
    >
      <div className={WRAP}>
        <H2 tone="text-[#0d0d0d]" className="mb-5">
          {contact.title}
        </H2>
        <p className="text-lg leading-relaxed max-w-[46ch] mb-12">{contact.subtitle}</p>
        <a
          href={`mailto:jotadev@nozutech.dev?subject=${contact.emailSubject}`}
          onClick={handleEmail}
          className={`block w-fit text-[1.6rem] sm:text-4xl md:text-[4rem] leading-tight font-semibold tracking-[-0.035em] ${LINK_DARK}`}
        >
          jotadev@nozutech.dev
        </a>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[17px] font-medium">
          <a href={`https://wa.me/34604923459?text=${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className={LINK_DARK}>
            WhatsApp
          </a>
          <a href="https://github.com/nozutech" target="_blank" rel="noopener noreferrer" className={LINK_DARK}>
            GitHub
          </a>
          <span className="font-normal text-base">{contact.footer}</span>
        </div>
      </div>
    </section>
  );
}

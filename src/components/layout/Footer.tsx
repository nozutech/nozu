"use client";

import { WRAP } from "@/components/ui/base";
import { useLang } from "@/contexts/LanguageContext";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="py-8 border-t border-white/10">
      <div className={`${WRAP} flex flex-col sm:flex-row justify-between gap-2 text-sm text-[#8f8881]`}>
        <span>NozuTech, Jonathan Neto</span>
        <span>
          © {new Date().getFullYear()} {t.footer.rights}
        </span>
      </div>
    </footer>
  );
}

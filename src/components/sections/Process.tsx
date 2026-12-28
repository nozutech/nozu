"use client";

import { H2, WRAP } from "@/components/ui/base";
import { useLang } from "@/contexts/LanguageContext";

// Cada color es un pago. La altura es lo que llevas pagado en ese momento
const PAY = ["#e8e3dc", "#fbbd23", "#f97316"];
const SHARE = [33, 33, 34];

function Stairs({ labels }: { labels: string[] }) {
  return (
    <div className="grid grid-cols-3 h-[210px] md:h-[300px]" aria-hidden>
      {PAY.map((_, col) => (
        <div key={col} className="flex flex-col justify-end">
          {[2, 1, 0]
            .filter((i) => i <= col)
            .map((i) => (
              <div key={i} style={{ background: PAY[i], height: `${SHARE[i]}%` }} className="px-3 md:px-5 pt-2 md:pt-3 text-[#0d0d0d]">
                {i === col && (
                  <span className="text-2xl md:text-[2.5rem] font-semibold tracking-[-0.03em] leading-none tabular-nums">{labels[i]}</span>
                )}
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

export function Process() {
  const { t } = useLang();
  const { process, payment } = t;
  const payments = payment.items.slice(0, 3);
  const agreed = payment.items[3];

  return (
    <section className="py-24 md:py-32">
      <div className={WRAP}>
        <H2 className="mb-12 md:mb-16">{process.title}</H2>

        <ol className="grid gap-y-9 md:grid-cols-[1fr_1fr_2fr_1fr]">
          {process.steps.map((step, i) => (
            <li key={step.num} className="border-t border-white/15 pt-5 md:pr-7">
              <h3 className="text-white font-semibold text-lg leading-snug mb-2 text-balance">
                {i + 1}. {step.title}
              </h3>
              <p className="text-[#a09890] text-[15px] leading-relaxed max-w-[40ch]">{step.body}</p>
            </li>
          ))}
        </ol>

        {/* Mismas columnas que los pasos: la escalera queda debajo del 3 y el 4 */}
        <div className="mt-16 md:mt-14 grid gap-y-10 md:gap-y-6 md:grid-cols-[2fr_3fr] md:items-end">
          <div className="md:pr-10">
            <h3 className="text-white text-[1.75rem] font-semibold tracking-[-0.02em] mb-3">{payment.title}</h3>
            <p className="text-[#a09890] text-[15px] leading-relaxed max-w-[38ch]">{agreed.body}</p>
          </div>
          <Stairs labels={payments.map((item) => item.icon)} />
          <div className="hidden md:block" />
          <ol className="grid gap-7 md:grid-cols-3 md:gap-0 -mt-3 md:mt-0">
            {payments.map((item, i) => (
              <li key={item.title} className="md:pr-6 flex md:block gap-3">
                <span aria-hidden className="md:hidden mt-1.5 size-3 shrink-0" style={{ background: PAY[i] }} />
                <div>
                  <h4 className="text-white font-semibold text-[15px] mb-1.5">
                    <span className="sr-only">{item.icon}. </span>
                    {item.title}
                  </h4>
                  <p className="text-[#a09890] text-sm leading-relaxed">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

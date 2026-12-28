// El logo en sus tres piezas. Al cargar se juntan (animación .plano en globals.css)
export function LogoPlanes({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 970" className={className} aria-hidden>
      <path className="plano plano-1" fill="#e8e3dc" d="M405 334 L642 470 L642 478 L100 907 L52 942 Q20 966 9 970 Q0 972 0 965 Q2 953 17 927 L100 794 Z M642 268 L642 478 L960 710 Q985 723 996 717 L1000 704 Z" />
      <path className="plano plano-2" fill="#fbbd23" d="M646 30 L642 476 L404 336 L500 185 L588 54 Q608 31 635 30 Z" />
      <path className="plano plano-3" fill="#f97316" d="M642 30 Q672 34 696 80 L718 121 L983 650 Q1000 684 1000 708 L642 274 Z" />
    </svg>
  );
}

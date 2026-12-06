import { ORBIT_BACK, ORBIT_FRONT, STAR } from "./Logo";

const crisp = { vectorEffect: "non-scaling-stroke" } as const;

function Mark({ x, y, size, inverted = false }: { x: number; y: number; size: number; inverted?: boolean }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 32 32">
      <path d={ORBIT_BACK} fill="none" className="stroke-sb-500" strokeWidth="1.6" strokeLinecap="round" />
      <path d={STAR} className={inverted ? "fill-white stroke-white" : "fill-sb-900 stroke-sb-900"} strokeWidth="1.4" strokeLinejoin="round" />
      <path d={ORBIT_FRONT} fill="none" className={inverted ? "stroke-sb-900" : "stroke-white"} strokeWidth="4.4" strokeLinecap="round" />
      <path d={ORBIT_FRONT} fill="none" className="stroke-sb-500" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Brand({ x, y, inverted = false }: { x: number; y: number; inverted?: boolean }) {
  return (
    <g>
      <Mark x={x} y={y - 14} size={18} inverted={inverted} />
      <text x={x + 22} y={y} className={`font-display text-[13px] tracking-tight ${inverted ? "fill-white" : "fill-sb-900"}`}>
        <tspan className="font-bold">Star</tspan>
        <tspan className="font-light">Bank</tspan>
      </text>
    </g>
  );
}

function Check({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="7" className="fill-sb-900" />
      <path d={`M${x - 3} ${y}l2 2 4-4.5`} className="stroke-white" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Screen({ x, y, w, h, r }: { x: number; y: number; w: number; h: number; r: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} className="fill-white" />;
}

export function DesktopMockup() {
  const nav = ["Accueil", "Comptes", "Virements", "Cartes", "Épargne", "Messages"];
  const ops = [
    ["Virement reçu", "+150 000"],
    ["Facture électricité", "-18 500"],
    ["Retrait DAB Cotonou", "-50 000"],
    ["Paiement marché", "-12 000"],
  ];
  return (
    <svg viewBox="0 0 640 486" aria-hidden="true" className="h-auto w-full">
      <path d="M286 400h68l10 58h-88Z" className="fill-sb-300" />
      <rect x="226" y="456" width="188" height="12" rx="6" className="fill-sb-300" />
      <rect x="0" y="0" width="640" height="404" rx="18" className="fill-ink stroke-white/25" strokeWidth="1.5" {...crisp} />
      <Screen x={12} y={12} w={616} h={380} r={8} />

      <rect x="12" y="12" width="122" height="380" rx="8" className="fill-sb-900" />
      <rect x="126" y="12" width="8" height="380" className="fill-sb-900" />
      <Brand x={26} y={42} inverted />
      {nav.map((n, i) => (
        <g key={n}>
          {i === 0 ? <rect x="20" y={68 + i * 34} width="106" height="26" rx="7" className="fill-white/10" /> : null}
          <text x="32" y={86 + i * 34} className={`font-sans text-[12px] ${i === 0 ? "fill-white font-semibold" : "fill-sb-300"}`}>
            {n}
          </text>
        </g>
      ))}
      <rect x="20" y="340" width="106" height="40" rx="8" className="fill-white/10" />
      <text x="32" y="357" className="fill-sb-300 font-sans text-[10px]">Opposition 7 j/7</text>
      <text x="32" y="372" className="fill-white font-sans text-[11px] font-semibold">+229 01 00 00 00 99</text>

      <text x="152" y="48" className="fill-sb-900 font-display text-[17px] font-bold">Bonjour Afi</text>
      <text x="152" y="64" className="fill-neutral-600 font-sans text-[11px]">Samedi 6 décembre</text>
      <circle cx="596" cy="44" r="14" className="fill-sb-50" />
      <text x="596" y="48" textAnchor="middle" className="fill-sb-900 font-sans text-[10px] font-semibold">AK</text>
      <rect x="512" y="32" width="66" height="24" rx="12" className="fill-sb-900" />
      <text x="545" y="48" textAnchor="middle" className="fill-white font-sans text-[10px] font-semibold">Virer</text>

      <rect x="152" y="80" width="226" height="108" rx="12" className="fill-sb-900" />
      <clipPath id="dm-balance">
        <rect x="152" y="80" width="226" height="108" rx="12" />
      </clipPath>
      <ellipse cx="330" cy="168" rx="92" ry="24" transform="rotate(-16 330 168)" fill="none" clipPath="url(#dm-balance)" className="stroke-sb-500" strokeWidth="1.25" {...crisp} />
      <text x="168" y="104" className="fill-sb-300 font-sans text-[11px]">Compte Étoile</text>
      <text x="168" y="136" className="fill-white font-display text-[23px] font-bold">1 250 000 FCFA</text>
      <text x="168" y="172" className="fill-sb-300 font-sans text-[10px] tracking-wider">BJ999 •••• •••• 4821</text>

      <rect x="390" y="80" width="226" height="108" rx="12" className="fill-sb-50 stroke-sb-300" strokeWidth="1" {...crisp} />
      <text x="406" y="104" className="fill-neutral-700 font-sans text-[11px]">Épargne Horizon</text>
      <text x="406" y="134" className="fill-sb-900 font-display text-[21px] font-bold">480 000 FCFA</text>
      <rect x="406" y="150" width="194" height="6" rx="3" className="fill-sb-300" />
      <rect x="406" y="150" width="124" height="6" rx="3" className="fill-sb-500" />
      <text x="406" y="174" className="fill-neutral-600 font-sans text-[10px]">Objectif : 750 000 FCFA</text>

      <rect x="152" y="200" width="282" height="180" rx="12" className="fill-white stroke-sb-300" strokeWidth="1" {...crisp} />
      <text x="168" y="224" className="fill-sb-900 font-sans text-[12px] font-semibold">Solde sur 6 mois</text>
      <text x="418" y="224" textAnchor="end" className="fill-sb-900 font-sans text-[11px] font-semibold">+4,2 %</text>
      <path d="M168 338C196 334 208 312 236 316S280 290 306 294S350 262 376 266S406 246 418 242V352H168Z" className="fill-sb-50" />
      <path d="M168 338C196 334 208 312 236 316S280 290 306 294S350 262 376 266S406 246 418 242" fill="none" className="stroke-sb-900" strokeWidth="2.5" {...crisp} />
      <circle cx="418" cy="242" r="4.5" className="fill-sb-500 stroke-white" strokeWidth="2" />
      {["Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."].map((m, i) => (
        <text key={m} x={170 + i * 49} y="370" className="fill-neutral-600 font-sans text-[9.5px]">
          {m}
        </text>
      ))}

      <rect x="446" y="200" width="170" height="180" rx="12" className="fill-white stroke-sb-300" strokeWidth="1" {...crisp} />
      <text x="460" y="224" className="fill-sb-900 font-sans text-[12px] font-semibold">Dernières opérations</text>
      {ops.map(([l, a], i) => (
        <g key={l}>
          <text x="460" y={256 + i * 34} className="fill-neutral-700 font-sans text-[10.5px]">
            {l}
          </text>
          <text x="602" y={256 + i * 34} textAnchor="end" className="fill-sb-900 font-sans text-[10.5px] font-semibold">
            {a}
          </text>
          {i < ops.length - 1 ? <path d={`M460 ${270 + i * 34}H602`} className="stroke-sb-300" strokeWidth="1" {...crisp} /> : null}
        </g>
      ))}
    </svg>
  );
}

export function TabletMockup() {
  return (
    <svg viewBox="0 0 640 452" aria-hidden="true" className="h-auto w-full">
      <rect x="0" y="0" width="640" height="452" rx="30" className="fill-ink stroke-white/25" strokeWidth="1.5" {...crisp} />
      <circle cx="320" cy="14" r="3" className="fill-white/30" />
      <Screen x={18} y={26} w={604} h={408} r={12} />

      <Brand x={40} y={60} />
      {["Particuliers", "Professionnels", "Banque en ligne", "Agences"].map((n, i) => (
        <text key={n} x={220 + i * 82} y="58" className={`font-sans text-[10.5px] font-semibold ${i === 0 ? "fill-sb-900" : "fill-neutral-600"}`}>
          {n}
        </text>
      ))}
      <path d="M220 66h54" className="stroke-sb-900" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 80H622" className="stroke-sb-300" strokeWidth="1" {...crisp} />

      <text x="40" y="112" className="fill-neutral-600 font-sans text-[11px]">Particuliers, comptes courants</text>
      <text x="40" y="150" className="fill-sb-900 font-display text-[32px] font-bold tracking-tight">Compte Étoile</text>
      <text x="40" y="176" className="fill-neutral-700 font-sans text-[12.5px]">Votre compte, votre carte et l&apos;application</text>
      <text x="40" y="193" className="fill-neutral-700 font-sans text-[12.5px]">réunis dans une seule offre.</text>
      <text x="40" y="236" className="fill-sb-900 font-display text-[28px] font-bold">1 500 FCFA</text>
      <text x="40" y="254" className="fill-neutral-600 font-sans text-[11px]">par mois, tout compris</text>
      {["Carte Étoile incluse", "Application mobile", "Alertes SMS à chaque paiement"].map((t, i) => (
        <g key={t}>
          <Check x={47} y={282 + i * 26} />
          <text x="62" y={286 + i * 26} className="fill-sb-900 font-sans text-[12px] font-semibold">
            {t}
          </text>
        </g>
      ))}
      <rect x="40" y="366" width="176" height="38" rx="9" className="fill-sb-900" />
      <text x="128" y="389" textAnchor="middle" className="fill-white font-sans text-[12px] font-semibold">Ouvrir un Compte Étoile</text>

      <rect x="356" y="108" width="242" height="300" rx="18" className="fill-sb-50" />
      <rect x="382" y="134" width="190" height="120" rx="12" className="fill-white stroke-sb-300" strokeWidth="1" {...crisp} />
      <rect x="370" y="176" width="214" height="135" rx="13" className="fill-sb-900" />
      <clipPath id="tb-card">
        <rect x="370" y="176" width="214" height="135" rx="13" />
      </clipPath>
      <ellipse cx="530" cy="214" rx="104" ry="28" transform="rotate(-20 530 214)" fill="none" clipPath="url(#tb-card)" className="stroke-sb-500" strokeWidth="1.25" {...crisp} />
      <Mark x={546} y={188} size={26} inverted />
      <text x="386" y="204" className="fill-white font-display text-[11px]">
        <tspan className="font-bold">Star</tspan>
        <tspan className="font-light">Bank</tspan>
      </text>
      <rect x="386" y="222" width="30" height="22" rx="4" className="fill-sb-300" />
      <text x="386" y="280" className="fill-white font-display text-[13px] tracking-[0.14em]">4821 0000 0000 2026</text>
      <text x="386" y="298" className="fill-sb-300 font-sans text-[10px]">Carte Étoile</text>
      <text x="568" y="298" textAnchor="end" className="fill-sb-300 font-sans text-[10px]">12/29</text>
      <rect x="370" y="330" width="214" height="62" rx="12" className="fill-white" />
      <text x="386" y="354" className="fill-neutral-600 font-sans text-[10.5px]">Plafond de paiement</text>
      <text x="386" y="378" className="fill-sb-900 font-display text-[15px] font-bold">500 000 FCFA / mois</text>
    </svg>
  );
}

export function LaptopMockup() {
  const rows = [
    ["Caissière", "185 000", "Payé"],
    ["Magasinier", "160 000", "Payé"],
    ["Livreur", "140 000", "Programmé"],
    ["Comptable", "260 000", "Programmé"],
  ];
  const kpis = [
    ["Encaissements du jour", "412 500 FCFA"],
    ["Paiements par carte", "38"],
    ["Solde du compte pro", "3 870 000 FCFA"],
  ];
  return (
    <svg viewBox="0 0 680 440" aria-hidden="true" className="h-auto w-full">
      <rect x="50" y="0" width="580" height="384" rx="18" className="fill-ink stroke-white/25" strokeWidth="1.5" {...crisp} />
      <Screen x={64} y={14} w={552} h={356} r={8} />
      <path d="M0 384H680L664 410C660 416 654 420 646 420H34C26 420 20 416 16 410Z" className="fill-sb-300" />
      <rect x="296" y="384" width="88" height="8" rx="4" className="fill-white/60" />

      <Brand x={84} y={44} />
      <rect x="182" y="30" width="118" height="20" rx="10" className="fill-sb-50" />
      <text x="241" y="44" textAnchor="middle" className="fill-sb-900 font-sans text-[10px] font-semibold">Espace professionnel</text>
      <path d="M64 62H616" className="stroke-sb-300" strokeWidth="1" {...crisp} />

      {kpis.map(([l, v], i) => (
        <g key={l}>
          <rect x={84 + i * 178} y="76" width="166" height="70" rx="11" className={i === 0 ? "fill-sb-900" : "fill-sb-50"} />
          <text x={98 + i * 178} y="100" className={`font-sans text-[10.5px] ${i === 0 ? "fill-sb-300" : "fill-neutral-700"}`}>
            {l}
          </text>
          <text x={98 + i * 178} y="128" className={`font-display text-[18px] font-bold ${i === 0 ? "fill-white" : "fill-sb-900"}`}>
            {v}
          </text>
        </g>
      ))}

      <text x="84" y="176" className="fill-sb-900 font-display text-[14px] font-bold">Virement de masse, salaires de décembre</text>
      <text x="84" y="194" className="fill-neutral-600 font-sans text-[10.5px]">4 bénéficiaires, exécution le 28 décembre</text>
      <rect x="84" y="206" width="512" height="26" rx="6" className="fill-sb-50" />
      {["Bénéficiaire", "Montant (FCFA)", "Statut"].map((h, i) => (
        <text key={h} x={[98, 330, 500][i]} y="223" className="fill-neutral-700 font-sans text-[10px] font-semibold">
          {h}
        </text>
      ))}
      {rows.map(([n, a, s], i) => {
        const y = 252 + i * 24;
        const paid = s === "Payé";
        return (
          <g key={n}>
            <text x="98" y={y} className="fill-ink font-sans text-[11px]">
              {n}
            </text>
            <text x="330" y={y} className="fill-sb-900 font-sans text-[11px] font-semibold">
              {a}
            </text>
            <rect x="496" y={y - 13} width={paid ? 40 : 66} height="18" rx="9" className={paid ? "fill-sb-900" : "fill-sb-50 stroke-sb-300"} strokeWidth="1" {...crisp} />
            <text x={paid ? 516 : 529} y={y} textAnchor="middle" className={`font-sans text-[9.5px] font-semibold ${paid ? "fill-white" : "fill-sb-900"}`}>
              {s}
            </text>
            <path d={`M84 ${y + 10}H596`} className="stroke-sb-300" strokeWidth="1" {...crisp} />
          </g>
        );
      })}
      <text x="84" y="356" className="fill-neutral-700 font-sans text-[11px]">Total : 745 000 FCFA</text>
      <rect x="470" y="336" width="126" height="28" rx="8" className="fill-sb-900" />
      <text x="533" y="354" textAnchor="middle" className="fill-white font-sans text-[11px] font-semibold">Valider l&apos;envoi</text>
    </svg>
  );
}

export function SecurityPhoneMockup({ className = "h-auto w-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 600" aria-hidden="true" className={className}>
      <rect x="0" y="0" width="300" height="600" rx="46" className="fill-ink stroke-white/25" strokeWidth="1.5" {...crisp} />
      <Screen x={12} y={12} w={276} h={576} r={36} />
      <rect x="110" y="24" width="80" height="22" rx="11" className="fill-ink" />
      <text x="40" y="40" className="fill-sb-900 font-sans text-[12px] font-semibold">09:41</text>

      <rect x="26" y="64" width="248" height="62" rx="16" className="fill-sb-900" />
      <Mark x={38} y={78} size={22} inverted />
      <text x="70" y="90" className="fill-white font-sans text-[11px] font-semibold">StarBank, alerte sécurité</text>
      <text x="70" y="108" className="fill-sb-300 font-sans text-[10.5px]">Un appel vous demande votre code ?</text>

      <circle cx="150" cy="200" r="46" className="fill-sb-50" />
      <path d="M150 168 176 178V198C176 216 165 229 150 235C135 229 124 216 124 198V178Z" className="fill-sb-900" />
      <path d="M139 200l8 8 15-17" className="stroke-sb-500" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      <text x="150" y="280" textAnchor="middle" className="fill-sb-900 font-display text-[21px] font-bold">Raccrochez.</text>
      {["StarBank ne vous demandera jamais", "votre code secret, ni les codes", "reçus par SMS."].map((l, i) => (
        <text key={l} x="150" y={306 + i * 18} textAnchor="middle" className="fill-neutral-700 font-sans text-[12.5px]">
          {l}
        </text>
      ))}

      <rect x="34" y="370" width="232" height="70" rx="14" className="fill-sb-50" />
      <text x="50" y="392" className="fill-neutral-700 font-sans text-[10.5px]">Code secret</text>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={58 + i * 22} cy="416" r="6" className="fill-sb-900" />
      ))}
      <path d="M50 416H184" className="stroke-sb-500" strokeWidth="3" strokeLinecap="round" />
      <text x="252" y="420" textAnchor="end" className="fill-sb-900 font-sans text-[10.5px] font-semibold">Personnel</text>

      <rect x="34" y="462" width="232" height="44" rx="12" className="fill-sb-900" />
      <text x="150" y="489" textAnchor="middle" className="fill-white font-sans text-[13px] font-semibold">Faire opposition</text>
      <rect x="34" y="516" width="232" height="44" rx="12" className="fill-white stroke-sb-900" strokeWidth="1.5" {...crisp} />
      <text x="150" y="543" textAnchor="middle" className="fill-sb-900 font-sans text-[13px] font-semibold">Signaler le message</text>
    </svg>
  );
}

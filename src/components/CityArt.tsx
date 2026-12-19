import { useId } from "react";

type Palette = { from: string; to: string; accent: string };

const palettes: Record<string, Palette> = {
  samarkand: { from: "#1f3c88", to: "#1ab5b0", accent: "#f4a62a" },
  bukhara: { from: "#8a2a4d", to: "#e8803f", accent: "#ffd37a" },
  khiva: { from: "#0b7a78", to: "#8fd9cf", accent: "#f4a62a" },
  tashkent: { from: "#0e1a3d", to: "#2f56b8", accent: "#f4a62a" },
};

function Skyline({ slug, accent }: { slug: string; accent: string }) {
  const ink = "#0e1a3d";
  switch (slug) {
    case "samarkand":
      return (
        <g>
          {[78, 322].map((cx) => (
            <g key={cx}>
              <rect x={cx - 34} y={210} width={68} height={90} fill={ink} />
              <ellipse cx={cx} cy={206} rx={36} ry={44} fill={ink} />
              {[-18, 0, 18].map((d) => (
                <path key={d} d={`M${cx + d} 300 V 170`} stroke={accent} strokeOpacity={0.35} strokeWidth={2} />
              ))}
              <path d={`M${cx} 162 V 146`} stroke={ink} strokeWidth={4} />
            </g>
          ))}
        </g>
      );
    case "bukhara":
      return (
        <g>
          <path d="M300 300 L309 96 H331 L340 300 Z" fill={ink} />
          <rect x={304} y={150} width={32} height={8} fill={accent} fillOpacity={0.55} />
          <rect x={306} y={200} width={28} height={8} fill={accent} fillOpacity={0.55} />
          <path d="M306 96 Q320 62 334 96 Z" fill={ink} />
          <rect x={30} y={236} width={70} height={64} fill={ink} />
          <ellipse cx={65} cy={236} rx={35} ry={26} fill={ink} />
        </g>
      );
    case "khiva":
      return (
        <g>
          <rect x={44} y={150} width={78} height={150} fill={ink} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={44} y={170 + i * 26} width={78} height={9} fill={accent} fillOpacity={0.6} />
          ))}
          <path d="M44 150 Q83 100 122 150 Z" fill={ink} />
          <rect x={300} y={220} width={70} height={80} fill={ink} />
          <ellipse cx={335} cy={220} rx={35} ry={24} fill={ink} />
        </g>
      );
    default:
      return (
        <g>
          <rect x={36} y={120} width={14} height={180} fill={ink} />
          <circle cx={43} cy={112} r={14} fill={ink} />
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M${290 + i * 40 - 18} 300 V 240 Q${290 + i * 40} 205 ${290 + i * 40 + 18} 240 V 300 Z`}
              fill={ink}
            />
          ))}
          <rect x={268} y={228} width={124} height={6} fill={accent} fillOpacity={0.6} />
        </g>
      );
  }
}

export default function CityArt({ slug, className = "" }: { slug: string; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const p = palettes[slug] ?? palettes.tashkent;
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={p.from} />
          <stop offset="1" stopColor={p.to} />
        </linearGradient>
        <pattern id={`p${uid}`} width="44" height="44" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="1.2">
            <rect x="9" y="9" width="26" height="26" />
            <rect x="9" y="9" width="26" height="26" transform="rotate(45 22 22)" />
          </g>
        </pattern>
      </defs>
      <rect width="400" height="300" fill={`url(#g${uid})`} />
      <rect width="400" height="300" fill={`url(#p${uid})`} />
      <circle cx="318" cy="70" r="30" fill={p.accent} fillOpacity="0.9" />
      <Skyline slug={slug} accent={p.accent} />
      <path
        d="M135 300 V152 Q135 100 200 72 Q265 100 265 152 V300 Z"
        fill="#0e1a3d"
      />
      <path
        d="M162 300 V164 Q162 126 200 106 Q238 126 238 164 V300 Z"
        fill="#fff"
        fillOpacity="0.14"
        stroke={p.accent}
        strokeWidth="2"
      />
    </svg>
  );
}

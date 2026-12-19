import { cities } from "@/data/cities";

const ORDER = ["tashkent", "samarkand", "bukhara", "khiva"];
const LABEL: Record<string, { dx: number; dy: number; anchor: "start" | "middle" | "end" }> = {
  tashkent: { dx: 0, dy: -22, anchor: "middle" },
  samarkand: { dx: 0, dy: 36, anchor: "middle" },
  bukhara: { dx: 0, dy: 36, anchor: "middle" },
  khiva: { dx: 0, dy: -22, anchor: "middle" },
};

function project(lat: number, lng: number) {
  return { x: 60 + (lng - 59.8) * 46, y: 50 + (41.9 - lat) * 78 };
}

export default function SilkRoadMap({ names }: { names: Record<string, string> }) {
  const pts = ORDER.map((slug) => {
    const c = cities.find((x) => x.slug === slug)!;
    return { slug, ...project(c.coords.lat, c.coords.lng) };
  });

  let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const mx = (a.x + b.x) / 2;
    d += ` C${mx.toFixed(1)} ${a.y.toFixed(1)}, ${mx.toFixed(1)} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }

  return (
    <svg viewBox="0 0 640 300" className="h-auto w-full" role="img" aria-label={ORDER.map((s) => names[s]).join(" → ")}>
      <path d={d} fill="none" stroke="#fff" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />
      <path d={d} pathLength={1} fill="none" stroke="#f4a62a" strokeWidth="4" strokeLinecap="round" className="route-path" />
      {pts.map((p, i) => {
        const lab = LABEL[p.slug];
        const delay = 0.3 + (i / (pts.length - 1)) * 2.4;
        return (
          <g key={p.slug} className="route-node" style={{ animationDelay: `${delay.toFixed(2)}s` }}>
            <circle cx={p.x} cy={p.y} r={17} fill="#f4a62a" fillOpacity="0.22" />
            <circle cx={p.x} cy={p.y} r={8} fill="#f4a62a" stroke="#0e1a3d" strokeWidth="2.5" />
            <text x={p.x + lab.dx} y={p.y + lab.dy} textAnchor={lab.anchor} fill="#fff" fontWeight="700" fontFamily="var(--font-sans)" className="route-label">
              {names[p.slug]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

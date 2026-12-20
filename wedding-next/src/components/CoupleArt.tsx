/* Artwork for the Bride & Groom section: marigold garland, arch portrait, "&" medallion */
import type { ReactNode } from "react";
import { ARCH, Mandala } from "./Ornaments";

/** The temple-arch outline scaled to width w, with straight sides down to height h. */
function archWindow(w: number, h: number) {
  const s = w / 400;
  const n = (v: string) => +(parseFloat(v) * s).toFixed(2);
  const body = ARCH.replace(/^M0,230 L0,175/, "").replace(/ L400,230$/, "");
  const arcs = body.replace(/A(\S+) (\S+) 0 0 1 ([\d.]+),([\d.]+)/g, (_m, rx, ry, x, y) => `A${n(rx)} ${n(ry)} 0 0 1 ${n(x)},${n(y)}`);
  return `M0,${h} L0,${n("175")}${arcs} L${w},${h} Z`;
}

const W = 200, H = 260;
const WINDOW = archWindow(W, H);
const OUTER = archWindow(W + 24, H + 24);

/** Portrait inside an arch-shaped window with a double gold frame. */
export function ArchPortrait({ id, initial, photo, alt }: { id: string; initial: string; photo?: string; alt: string }) {
  return (
    <svg className="arch-portrait" viewBox={`-14 -14 ${W + 28} ${H + 28}`} role={photo ? "img" : undefined} aria-label={photo ? alt : undefined} aria-hidden={photo ? undefined : true}>
      <defs>
        <clipPath id={`clip-${id}`}><path d={WINDOW} /></clipPath>
        <radialGradient id={`bg-${id}`} cx="50%" cy="38%" r="75%">
          <stop offset="0" stopColor="#8a2233" />
          <stop offset=".6" stopColor="#5c1420" />
          <stop offset="1" stopColor="#2a080c" />
        </radialGradient>
        <linearGradient id={`gold-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff1c9" />
          <stop offset=".45" stopColor="#d9b46a" />
          <stop offset="1" stopColor="#9a6f2c" />
        </linearGradient>
      </defs>

      <path d={OUTER} transform="translate(-12 -12)" fill="none" stroke={`url(#gold-${id})`} strokeWidth="1.2" opacity=".8" />
      <g clipPath={`url(#clip-${id})`}>
        <rect x="0" y="0" width={W} height={H} fill={`url(#bg-${id})`} />
        {photo ? (
          <image href={photo} x="0" y="0" width={W} height={H} preserveAspectRatio="xMidYMid slice" />
        ) : (
          <>
            <foreignObject x="0" y="0" width={W} height={H}>
              <Mandala className="arch-portrait__mandala" />
            </foreignObject>
            <text x={W / 2} y={H * 0.66} textAnchor="middle" className="arch-portrait__initial" fill={`url(#gold-${id})`}>{initial}</text>
          </>
        )}
      </g>
      <path d={WINDOW} fill="none" stroke={`url(#gold-${id})`} strokeWidth="3" />
      <circle cx={W / 2} cy="-2" r="5" fill={`url(#gold-${id})`} />
    </svg>
  );
}

/* ---------- Marigold garland (toran) ---------- */
const COLORS = ["#f08a1c", "#f7b928", "#e8701a"];

function Marigold({ x, y, r = 10, c = 0 }: { x: number; y: number; r?: number; c?: number }) {
  const col = COLORS[c % COLORS.length];
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={col} />
      <circle r={r * 0.72} fill="none" stroke="rgba(120,40,0,.35)" strokeWidth={r * 0.35} strokeDasharray="2 1.6" />
      <circle r={r * 0.3} fill="rgba(255,230,150,.85)" />
    </g>
  );
}

function Leaf({ x, y, rot }: { x: number; y: number; rot: number }) {
  return <path transform={`translate(${x} ${y}) rotate(${rot})`} d="M0 0C6-4 18-4 26 0 18 4 6 4 0 0Z" fill="#3f8f3a" stroke="#2b6a29" strokeWidth=".8" />;
}

export function Garland({ className }: { className?: string }) {
  const swags = 4, span = 300, top = 12, sag = 150;
  const items: ReactNode[] = [];
  for (let s = 0; s < swags; s++) {
    const x0 = s * span;
    for (let i = 1; i < 14; i++) {
      const t = i / 14;
      const x = x0 + span * t;
      const y = (1 - t) * (1 - t) * top + 2 * (1 - t) * t * sag + t * t * top;
      if (i % 3 === 0) items.push(<Leaf key={`l${s}-${i}`} x={x} y={y + 4} rot={i % 2 ? 60 : 120} />);
      items.push(<Marigold key={`f${s}-${i}`} x={x} y={y} c={i + s} />);
    }
  }
  const drops = Array.from({ length: swags + 1 }, (_, k) => k * span);
  return (
    <svg className={className} viewBox="0 0 1200 190" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d="M0 8H1200" stroke="#c49a4c" strokeWidth="3" />
      {items}
      {drops.map((x, k) => (
        <g key={`d${k}`} className="garland__drop" style={{ transformOrigin: `${x}px 10px`, animationDelay: `${-k * 0.7}s` }}>
          <path d={`M${x} 10V150`} stroke="#c49a4c" strokeWidth="1.5" />
          <Leaf x={x} y={40} rot={50} />
          <Leaf x={x} y={40} rot={130} />
          {[24, 50, 76, 102, 128].map((y, j) => <Marigold key={y} x={x} y={y} r={j === 4 ? 12 : 9} c={j + k} />)}
          <path d={`M${x - 6} 142 L${x} 172 L${x + 6} 142Z`} fill="#c49a4c" />
        </g>
      ))}
    </svg>
  );
}

/** Gold medallion holding the ampersand between the two cards. */
export function AmpMedallion() {
  return (
    <div className="amp-medallion" aria-hidden="true">
      <svg className="amp-medallion__ring" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="56" fill="none" stroke="#d9b46a" strokeWidth="1" strokeDasharray="2 5" strokeLinecap="round" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 22.5} 60 60)`} d="M60 6c3 4 3 8 0 11-3-3-3-7 0-11Z" fill="#d9b46a" />
        ))}
      </svg>
      <span className="amp-medallion__core">&amp;</span>
    </div>
  );
}

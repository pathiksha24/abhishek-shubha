/* Decorative SVG artwork: temple arch, mandala, lotus, dividers, icons */
import type { ReactNode } from "react";

export const ARCH =
  "M0,230 L0,175 A24 24 0 0 1 14,140 A24 24 0 0 1 40,112 A24 24 0 0 1 72,90 A25 25 0 0 1 106,70 A23 23 0 0 1 138,52 A21 21 0 0 1 166,34 A16 16 0 0 1 186,18 A12 12 0 0 1 200,6 A12 12 0 0 1 214,18 A16 16 0 0 1 234,34 A21 21 0 0 1 262,52 A23 23 0 0 1 294,70 A25 25 0 0 1 328,90 A24 24 0 0 1 360,112 A24 24 0 0 1 386,140 A24 24 0 0 1 400,175 L400,230";

export function ArchLine({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 230" aria-hidden="true">
      <path d={ARCH} pathLength={1} />
    </svg>
  );
}

/** Filled arch top for paper panels (the panel body continues below it in CSS) */
export function ArchPanel({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 230" aria-hidden="true">
      <path className="arch-fill" d={ARCH + " Z"} />
      <path className="arch-stroke" d={ARCH} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Mandala({ className }: { className?: string }) {
  const rings = [
    { n: 12, r: 70, len: 38, w: 14 },
    { n: 18, r: 120, len: 46, w: 16 },
    { n: 24, r: 180, len: 52, w: 16 },
    { n: 36, r: 245, len: 40, w: 12 },
  ];
  return (
    <svg className={className} viewBox="-320 -320 640 640" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        {[40, 100, 160, 230, 290, 305].map((r) => (
          <circle key={r} r={r} />
        ))}
        {rings.map(({ n, r, len, w }) =>
          Array.from({ length: n }, (_, i) => (
            <path
              key={`${r}-${i}`}
              transform={`rotate(${(360 / n) * i})`}
              d={`M0,-${r - len / 2} C${w},-${r} ${w / 2},-${r + len / 2} 0,-${r + len / 2} C-${w / 2},-${r + len / 2} -${w},-${r} 0,-${r - len / 2}Z`}
            />
          ))
        )}
        {Array.from({ length: 72 }, (_, i) => (
          <circle key={`d${i}`} r="2.2" cx="0" cy="-298" transform={`rotate(${5 * i})`} />
        ))}
      </g>
    </svg>
  );
}

export function Lotus({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 40" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round">
        <path d="M32 6c-6 7-7 17 0 26 7-9 6-19 0-26Z" />
        <path d="M32 32c-8-2-15-9-17-19 8 1 14 6 17 13" />
        <path d="M32 32c8-2 15-9 17-19-8 1-14 6-17 13" />
        <path d="M30 32C21 33 10 29 4 21c8-1 15 2 20 7" />
        <path d="M34 32c9 1 20-3 26-11-8-1-15 2-20 7" />
        <path d="M14 36h36" />
      </g>
    </svg>
  );
}

export function Divider({ light = false }: { light?: boolean }) {
  return (
    <div className={`divider${light ? " divider--light" : ""}`} aria-hidden="true">
      <span />
      <Lotus className="divider__lotus" />
      <span />
    </div>
  );
}

type IconName = "pin" | "whatsapp" | "link" | "share" | "calendar" | "arrow" | "flag" | "diya" | "leaf" | "menu" | "close";

const ICONS: Record<IconName, ReactNode> = {
  pin: <><path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z" /><circle cx="12" cy="9" r="2.5" /></>,
  whatsapp: (
    <path
      fill="currentColor"
      stroke="none"
      d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.92 9.92 0 1 0 12.04 2Zm5.8 14.1c-.24.68-1.4 1.3-1.94 1.34-.5.05-1.13.07-1.82-.12a16.6 16.6 0 0 1-1.65-.6c-2.9-1.26-4.8-4.18-4.94-4.37-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.29.57-.36.77-.36h.55c.18 0 .42-.07.65.5.24.57.82 1.99.89 2.13.07.15.12.32.02.51-.1.2-.14.31-.29.48l-.43.5c-.14.14-.29.3-.12.6.17.28.75 1.24 1.6 2 1.1.98 2.03 1.28 2.32 1.43.29.14.46.12.63-.08.17-.19.72-.84.91-1.13.2-.29.39-.24.65-.14.27.1 1.68.79 1.97.93.29.15.48.22.55.34.07.12.07.7-.17 1.38Z"
    />
  ),
  link: <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />,
  share: <><circle cx="18" cy="5" r="2.5" /><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="19" r="2.5" /><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15.5" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  arrow: <path d="M7 17 17 7M9 7h8v8" />,
  flag: <path d="M5 21V4m0 0c4-2 6 2 10 0s4 0 4 0v9s-2 1-4 0-6-2-10 0" />,
  diya: <><path d="M12 3c-2 2.6-2.3 4.8 0 6.5 2.3-1.7 2-3.9 0-6.5Z" /><path d="M3 13h18c-1 4-4.5 6-9 6s-8-2-9-6Z" /><path d="M9 21h6" /></>,
  leaf: <><path d="M3 17C6 7 14 4 21 5c0 8-5 14-14 14" /><path d="M3 21 13 11" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className ?? "icon"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

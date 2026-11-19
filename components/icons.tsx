import type { CardIcon } from "@/data/solutions";

/** Simple 24×24 stroke icons used on solution cards and covers. */
export const ICON_PATHS: Record<CardIcon, string[]> = {
  wrench: ["M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"],
  "shield-check": ["M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z", "M8.5 12l2.5 2.5 4.5-5"],
  clock: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M12 7v5l3 2"],
  hotel: ["M4 21V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16", "M2 21h20", "M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1", "M10 21v-3h4v3"],
  chart: ["M3 21h18", "M6 17v-5M11 17V8M16 17v-8M21 17V5"],
  phone: ["M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z", "M11 18h2"],
  cloud: ["M7 18a5 5 0 0 1-.8-9.94A7 7 0 0 1 19.5 9 4.5 4.5 0 0 1 18 18z"],
  refresh: ["M20 11a8 8 0 0 0-14.9-3.5L4 9", "M4 4v5h5", "M4 13a8 8 0 0 0 14.9 3.5L20 15", "M20 20v-5h-5"],
  globe: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z", "M3 12h18", "M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"],
  search: ["M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14z", "M21 21l-5-5"],
  shield: ["M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"],
  clipboard: ["M9 4h6v3H9z", "M9 5H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-3", "M9 14l2 2 4-4"],
  code: ["M8 7l-5 5 5 5", "M16 7l5 5-5 5", "M14 4l-4 16"],
  server: ["M4 3h16v7H4z", "M4 14h16v7H4z", "M8 6.5h.01M8 17.5h.01", "M12 6.5h5M12 17.5h5"],
  monitor: ["M3 4h18v12H3z", "M8 21h8", "M12 16v5"],
  printer: ["M7 9V3h10v6", "M7 17H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-3", "M7 14h10v7H7z"],
  video: ["M3 6h12v12H3z", "M15 10l6-3v10l-6-3"],
  tv: ["M3 6h18v12H3z", "M8 21h8", "M9 2l3 4 3-4"],
  zap: ["M13 2L4 14h7l-1 8 9-12h-7z"],
  mail: ["M3 5h18v14H3z", "M3 7l9 6 9-6"],
  wifi: ["M2 9a15 15 0 0 1 20 0", "M5.5 12.5a10 10 0 0 1 13 0", "M9 16a5 5 0 0 1 6 0", "M12 19.5h.01"],
  activity: ["M3 12h4l3-8 4 16 3-8h4"],
  network: ["M9 3h6v5H9z", "M3 16h6v5H3z", "M15 16h6v5h-6z", "M12 8v4M6 16v-4h12v4"],
  key: ["M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M11 11h10", "M18 11v3M21 11v2"],
  bell: ["M6 16V11a6 6 0 0 1 12 0v5l2 2H4z", "M10 21h4"],
  camera: ["M3 7h4l2-3h6l2 3h4v13H3z", "M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],
  database: ["M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3z", "M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5", "M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"],
  laptop: ["M5 5h14v10H5z", "M2 19h20l-2-4H4z"],
};

export function Icon({ name, size = 24, stroke = "#FFFFFF", strokeWidth = 1.6 }: { name: CardIcon; size?: number; stroke?: string; strokeWidth?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICON_PATHS[name].map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

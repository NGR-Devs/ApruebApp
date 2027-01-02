// Lightweight, MIT-compatible thematic SVG icons (~9 KB total, 0 external fonts/assets)
const s = (paths, size = 20, stroke = 1.9) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

export const ICONS = {
  home: s('<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5"/>'),
  book: s('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'),
  chart: s('<path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V8"/><path d="M17 16v-8"/>'),
  settings: s('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33 1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82 1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
  sun: s('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 16, 2),
  moon: s('<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z"/>', 16, 2),
  lamp: s('<path d="M12 3a6 6 0 0 0-4 10.5V16a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-2.5A6 6 0 0 0 12 3z"/><path d="M10 21h4"/>', 16, 2),
  oled: s('<circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/>', 16, 2),
  clock: s('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', 18, 2),
  repeat: s('<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>', 18, 2),
  alert: s('<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>', 18, 2),
  spark: s('<path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/>', 18, 2),
  flag: s('<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/>', 16, 2),
  back: s('<path d="M15 18l-6-6 6-6"/>', 18, 2),
  check: s('<polyline points="20 6 9 17 4 12"/>', 16, 2.4),
  close: s('<path d="M18 6L6 18M6 6l12 12"/>', 18, 2.1),
  bolt: s('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>', 18, 2),
  search: s('<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', 16, 2),
  info: s('<circle cx="12" cy="12" r="9"/><path d="M12 16v-4"/><path d="M12 8h.01"/>', 17, 2),
  arrowRight: s('<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>', 17, 2),
  // Thematic driving & learning icons
  car: s('<path d="M5 17h14v-5l-2-5H7l-2 5v5z"/><path d="M3 12h18"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>', 18, 1.9),
  truck: s('<rect x="2" y="6" width="13" height="11" rx="1.5"/><path d="M15 9h4l3 4v4h-7V9z"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="18" cy="17.5" r="1.8"/>', 18, 1.9),
  trailer: s('<rect x="1.5" y="6.5" width="11.5" height="9" rx="1"/><path d="M15 10h4.5l2.5 3.5V16H15v-6z"/><path d="M13 14h2"/><circle cx="5" cy="17.5" r="1.6"/><circle cx="10.2" cy="17.5" r="1.6"/><circle cx="19" cy="17.5" r="1.6"/>', 18, 1.8),
  bus: s('<rect x="4" y="3" width="16" height="15" rx="2"/><path d="M4 11h16"/><circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/><path d="M6 18v3M18 18v3"/>', 18, 1.9),
  bike: s('<circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h4l4 7"/><path d="M10 9l2 7"/>', 18, 1.9),
  moto: s('<circle cx="5.5" cy="16.5" r="3"/><circle cx="18.5" cy="16.5" r="3"/><path d="M8.5 16.5h6l2-6.5h-4l-1.5 3H8.5"/><path d="M15 7h3l2 3"/>', 18, 1.9),
  scooter: s('<circle cx="6" cy="17.5" r="2.2"/><circle cx="18" cy="17.5" r="2.2"/><path d="M8.2 17.5h7.6l-1.8-11h-2.5"/>', 18, 1.9),
  pedestrian: s('<circle cx="12" cy="4.5" r="1.8"/><path d="M12 7v5l-3 5M12 12l3 5M9 10l3-1 3 1"/>', 18, 1.9),
  speed: s('<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/><path d="M12 5v2M5.6 9l1.4 1M18.4 9l-1.4 1"/>', 18, 1.9),
  sign: s('<polygon points="12 2 22 19 2 19"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="16" x2="12.01" y2="16"/>', 18, 1.9),
  trafficLight: s('<rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="7" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="17" r="1.6"/>', 18, 1.9),
  road: s('<path d="M6 21L9 3h6l3 18"/><path d="M12 7v3M12 14v3"/>', 18, 1.9),
  shield: s('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>', 18, 1.9),
  graduation: s('<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>', 18, 1.9),
  bulb: s('<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.7.6 1 1.4 1 2.3h6c0-.9.3-1.7 1-2.3A7 7 0 0 0 12 2z"/>', 18, 1.9),
  star: s('<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>', 18, 1.9),
  wrench: s('<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2-2 1.5-3.5z"/>', 18, 1.9),
  leaf: s('<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.8-5.4 5-6"/>', 18, 1.9),
  doc: s('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>', 18, 1.9),
  heart: s('<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>', 18, 1.9),
  box: s('<path d="M21 8l-9-5-9 5v8l9 5 9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>', 18, 1.9),
  link: s('<path d="M10 13a5 5 0 0 0 7.1 0l3-3a5 5 0 0 0-7.1-7.1l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.1 0l-3 3a5 5 0 0 0 7.1 7.1l1.5-1.5"/>', 18, 1.9),
  radar: s('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 12l6-6"/>', 18, 1.9),
  building: s('<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1"/>', 18, 1.9),
  headlight: s('<path d="M9 6a6 6 0 0 0 0 12h2V6H9z"/><path d="M15 8h6M15 12h6M15 16h6"/>', 18, 1.9),
  disc: s('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v3M21 12h-3"/>', 18, 1.9),
  phone: s('<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', 18, 1.9),
  drop: s('<path d="M12 2.7l5.6 5.6a8 8 0 1 1-11.2 0L12 2.7z"/>', 18, 1.9),
};

export function iconFor(name, fallback = ICONS.info) {
  return ICONS[name] || fallback;
}

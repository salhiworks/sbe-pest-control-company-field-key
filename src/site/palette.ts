// Hawthorn's colours.
//  - ACCENTS colour buttons, links and the Field Key's chosen answer on the
//    light grounds (oat #efe9dd, vellum #f8f4ec, white). Every one keeps
//    vellum text readable on it and stays readable as text on oat and white
//    (WCAG AA, 4.5:1 or more; measured ratios beside each, on oat / white).
//    The owner picks one in the dashboard and cannot pick anything else.
//  - The dark bands (night #23271f) use their own fixed text colours (mist,
//    sage, berry), never the owner's accent.

export const ACCENTS = [
  { value: '#8b2a2c', label: 'Haw berry' }, // 7.05:1 on oat, 8.52:1 on white
  { value: '#33406b', label: 'Sloe' }, // 8.33:1, 10.07:1
  { value: '#2c5a3f', label: 'Ivy' }, // 6.58:1, 7.95:1
  { value: '#6b4626', label: 'Walnut' }, // 6.87:1, 8.30:1
  { value: '#33505d', label: 'Slate' }, // 7.10:1, 8.58:1
] as const;

export const DEFAULT_ACCENT = ACCENTS[0].value;

/** A darker shade of an approved accent for hover and pressed states. */
export function accentHover(value: string): string {
  const n = parseInt(value.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * 0.8);
  return `#${[16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('')}`;
}

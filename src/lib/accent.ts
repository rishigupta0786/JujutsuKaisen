import type { Kind } from "./characters";

/** Per-character light colour (HSL hue): gold for Special Grade, otherwise by kind, nudged per id. */
export function accentStyle(c: { id: number; kind: Kind; special: boolean }): React.CSSProperties {
  const base = c.special ? 45 : c.kind === "human" ? 205 : c.kind === "cursed" ? 350 : 280;
  return {
    "--h": base + ((c.id * 7) % 24) - 12,
    "--d": `${-((c.id * 1.7) % 9).toFixed(1)}s`,
  } as React.CSSProperties;
}

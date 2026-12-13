"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface TiltCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Max rotation in degrees toward the cursor. */
  max?: number;
  scale?: number;
}

/* ---- one shared pointer listener drives every card on the page ---- */
interface Entry {
  max: number;
}
const cards = new Map<HTMLElement, Entry>();
const cursor = { x: -1, y: -1, seen: false };
let raf = 0;
let listening = false;

const clamp = (n: number) => Math.max(-1, Math.min(1, n));

function update() {
  raf = 0;
  if (!cursor.seen) return;
  const vh = window.innerHeight;
  for (const [el, { max }] of cards) {
    const r = el.getBoundingClientRect();
    if (r.bottom < -200 || r.top > vh + 200) continue; // off-screen
    const dx = cursor.x - (r.left + r.width / 2);
    const dy = cursor.y - (r.top + r.height / 2);
    let kx: number;
    let ky: number;
    if (el.hasAttribute("data-active")) {
      // Hovered: follow the exact spot under the cursor.
      kx = clamp(dx / (r.width / 2));
      ky = clamp(dy / (r.height / 2));
    } else {
      // Like an eye: always turn fully toward the cursor's direction,
      // easing off only when the cursor is nearly at the card's centre.
      const dist = Math.hypot(dx, dy) || 1;
      const strength = Math.min(dist / 150, 1);
      kx = (dx / dist) * strength;
      ky = (dy / dist) * strength;
    }
    el.style.setProperty("--ry", `${(kx * max).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-ky * max).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(clamp((cursor.x - r.left) / r.width * 2 - 1) * 50 + 50).toFixed(1)}%`);
    el.style.setProperty("--my", `${(clamp((cursor.y - r.top) / r.height * 2 - 1) * 50 + 50).toFixed(1)}%`);
  }
}

const schedule = () => {
  if (!raf) raf = requestAnimationFrame(update);
};

function onMove(e: PointerEvent) {
  if (e.pointerType === "touch") return;
  cursor.x = e.clientX;
  cursor.y = e.clientY;
  cursor.seen = true;
  schedule();
}

function subscribe(el: HTMLElement, entry: Entry) {
  cards.set(el, entry);
  if (!listening) {
    listening = true;
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
  }
  schedule();
  return () => {
    cards.delete(el);
    if (!cards.size) {
      listening = false;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", schedule);
    }
  };
}

/**
 * Card that leans toward the cursor wherever it is on screen, and leans
 * harder, with a glare, when hovered. Children can use `.tilt-layer` + `--z`
 * for depth.
 */
export default function TiltCard({
  max = 14,
  scale = 1.03,
  className,
  children,
  style,
  ...rest
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    return el ? subscribe(el, { max }) : undefined;
  }, [max]);

  return (
    <div
      ref={ref}
      className={cn("tilt", className)}
      style={{ "--scale": scale, ...style } as React.CSSProperties}
      onPointerEnter={(e) => e.pointerType !== "touch" && ref.current?.setAttribute("data-active", "")}
      onPointerLeave={() => ref.current?.removeAttribute("data-active")}
      {...rest}
    >
      {children}
      <span className="tilt-glare" aria-hidden />
    </div>
  );
}

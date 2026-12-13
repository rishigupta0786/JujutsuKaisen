"use client";

import { useEffect, useRef } from "react";

interface HeroProps {
  total: number;
  sorcerers: number;
  spirits: number;
}

/**
 * Layered parallax: every `[data-depth]` element drifts with the cursor and
 * with scroll at its own speed. Positions are lerped in a rAF loop.
 */
export default function Hero({ total, sorcerers, spirits }: HeroProps) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const target = { x: 0, y: 0 };
    const cur = { x: 0, y: 0 };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth - 0.5;
      target.y = e.clientY / window.innerHeight - 0.5;
    };

    const tick = () => {
      cur.x += (target.x - cur.x) * 0.07;
      cur.y += (target.y - cur.y) * 0.07;
      const scroll = Math.min(window.scrollY, window.innerHeight * 1.2);
      for (const l of layers) {
        const d = Number(l.dataset.depth);
        l.style.transform = `translate3d(${(-cur.x * d * 90).toFixed(2)}px, ${(
          -cur.y * d * 60 + scroll * d * 0.55
        ).toFixed(2)}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      <div data-depth="0.15" className="absolute inset-0">
        <div className="orb left-[8%] top-[18%] h-[28rem] w-[28rem] bg-violet/40" />
        <div className="orb bottom-[5%] right-[6%] h-[34rem] w-[34rem] bg-crimson/35" />
      </div>

      <div data-depth="0.3" className="absolute inset-0 flex items-center justify-center">
        <div aria-hidden className="ring" />
        <span aria-hidden className="kanji select-none text-[min(70vw,46rem)] leading-none">
          呪
        </span>
      </div>

      <div data-depth="0.55" className="pointer-events-none absolute inset-0">
        {PARTICLES.map((p, i) => (
          <i
            key={i}
            className="particle"
            style={{ left: `${p.x}%`, top: `${p.y}%`, animationDelay: `${p.d}s`, width: p.s, height: p.s }}
          />
        ))}
      </div>

      <div data-depth="-0.1" className="relative z-10 px-6 text-center">
        <p className="rise mb-5 text-xs uppercase tracking-[0.6em] text-bone/60">Cursed Energy Archive</p>
        <h1 className="rise font-abcd text-[clamp(2.6rem,9vw,7.5rem)] leading-[0.95] text-bone [animation-delay:.1s]">
          JUJUTSU
          <br />
          <span className="grad-text [filter:drop-shadow(0_0_30px_rgb(255_45_75/0.5))]">KAISEN</span>
        </h1>
        <div className="rise mt-10 flex justify-center gap-8 text-center [animation-delay:.25s] sm:gap-14">
          <Stat n={total} label="Characters" />
          <Stat n={sorcerers} label="Humans" />
          <Stat n={spirits} label="Cursed Spirits" />
        </div>
        <a
          href="#roster"
          className="rise glass mt-12 inline-block rounded-full px-8 py-3 text-sm uppercase tracking-[0.35em] transition hover:bg-crimson/25 [animation-delay:.4s]"
        >
          Enter the roster ↓
        </a>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}

function Stat({ n, label }: { n: number; label: string }) {
  return (
    <div>
      <div className="font-newfont text-3xl text-bone sm:text-4xl">{n}</div>
      <div className="text-[0.65rem] uppercase tracking-[0.3em] text-bone/50">{label}</div>
    </div>
  );
}

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  x: (i * 37 + 11) % 100,
  y: (i * 53 + 7) % 100,
  d: (i % 9) * 0.7,
  s: 2 + (i % 4),
}));

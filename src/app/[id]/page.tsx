import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import TiltCard from "@/components/TiltCard";
import { getCharacter, getCharacters } from "@/lib/characters";
import { accentStyle } from "@/lib/accent";
import { cn } from "@/lib/utils";

type Params = Promise<{ id: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return getCharacters().map((c) => ({ id: String(c.id) }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const found = getCharacter(Number((await params).id));
  return { title: found?.character.name ?? "Not found" };
}

export default async function CharacterPage({ params }: { params: Params }) {
  const found = getCharacter(Number((await params).id));
  if (!found) notFound();
  const { character: c, prev, next } = found;

  const accent = accentStyle(c);
  const num = String(c.id).padStart(3, "0");
  const parts = c.name.split(" ");
  const last = parts.length > 1 ? parts[parts.length - 1] : c.name;
  const first = parts.length > 1 ? parts.slice(0, -1).join(" ") : "";
  const sections = [
    ["Appearance", c.appearance],
    ["Personality", c.personality],
    ["Abilities", c.abilities],
  ] as const;
  const stats = [
    ["Age", c.age],
    ["Gender", c.gender],
    ["Birthday", c.birthday],
  ];

  return (
    <div
      style={accent}
      className="relative mx-auto flex max-w-[96rem] flex-col px-4 pb-8 pt-24 sm:px-8 lg:h-[100svh] lg:overflow-hidden lg:pb-6"
    >
      <header className="relative mb-4 flex items-center justify-between gap-4">
        <Link href="/#roster" className="glass rounded-full px-4 py-2 text-xs uppercase tracking-[0.3em] text-bone/70 transition hover:bg-crimson/20 hover:text-bone">
          ← Roster
        </Link>
        <div className="flex gap-2 text-xs uppercase tracking-widest">
          <Link href={`/${prev.id}`} aria-label={`Previous: ${prev.name}`} className="glass flex max-w-48 items-center gap-2 rounded-full px-4 py-2 transition hover:bg-crimson/20">
            ← <span className="hidden truncate sm:inline">{prev.name}</span>
          </Link>
          <Link href={`/${next.id}`} aria-label={`Next: ${next.name}`} className="glass flex max-w-48 items-center gap-2 rounded-full px-4 py-2 transition hover:bg-crimson/20">
            <span className="hidden truncate sm:inline">{next.name}</span> →
          </Link>
        </div>
      </header>

      <div className="relative grid min-h-0 flex-1 gap-5 lg:grid-cols-[minmax(0,27rem)_1fr]">
        {/* ---- stage: the character, big ---- */}
        <TiltCard max={9} className={cn("card poster stage rise h-[36rem] lg:h-full", c.special && "card-special")}>
          <div className="poster-bg" aria-hidden>
            <span className="poster-swirl" />
            <span className="poster-ghost">{last}</span>
            <span className="poster-num">{num}</span>
          </div>

          <div className="poster-figure tilt-layer [--z:80px]">
            <Image
              src={c.image}
              alt={c.name}
              fill
              priority
              sizes="(max-width:1024px) 90vw, 27rem"
              className="bob object-contain object-bottom drop-shadow-[0_22px_30px_rgba(0,0,0,.7)]"
            />
          </div>

          <div className="poster-info tilt-layer [--z:45px]">
            <div className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em]">
              <i className={cn("size-1.5 rounded-full", c.status === "Alive" ? "bg-emerald-400 shadow-[0_0_10px_#34d399]" : c.status === "Deceased" ? "bg-crimson shadow-[0_0_10px_var(--color-crimson)]" : "bg-bone/40")} />
              <span className="text-bone/70">{c.status}</span>
              <span className="ml-auto index">№{num}</span>
            </div>
            <h1 className="mt-2 leading-none">
              {first && <span className="block truncate text-sm uppercase tracking-[0.35em] text-bone/60">{first}</span>}
              <span className="grad-text-h mt-1 block break-words font-newfont text-5xl">{last}</span>
            </h1>
            <div className="mt-3 flex flex-wrap gap-2 text-[0.65rem] uppercase tracking-wider">
              <span className="chip">{c.species}</span>
              <span className={cn("chip", c.special && "chip-hot")}>{c.grade}</span>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-3">
              {stats.map(([k, v]) => (
                <div key={k} className="min-w-0">
                  <dt className="text-[0.55rem] uppercase tracking-[0.25em] text-bone/40">{k}</dt>
                  <dd className="truncate text-sm" title={v}>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </TiltCard>

        {/* ---- three scrolling dossier panels ---- */}
        <div className="grid min-h-0 gap-5 lg:grid-cols-3">
          {sections.map(([title, paras], i) => (
            <TiltCard
              key={title}
              max={4}
              scale={1.01}
              className="card panel rise h-80 lg:h-auto"
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              <span className="panel-no" aria-hidden>0{i + 1}</span>
              <h2 className="shrink-0 text-xs uppercase tracking-[0.45em]" style={{ color: "hsl(var(--h) 100% 72%)" }}>
                {title}
              </h2>
              <div className="panel-line my-3 h-px shrink-0" />
              <div className="scroll-thin fade-y min-h-0 flex-1 space-y-3 overflow-y-auto pr-2 text-[0.92rem] leading-relaxed text-bone/70">
                {paras.length ? (
                  paras.map((p, j) => (
                    <p key={j} className={j === 0 ? "text-bone/90" : undefined}>{p}</p>
                  ))
                ) : (
                  <p className="text-bone/40">No records.</p>
                )}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </div>
  );
}

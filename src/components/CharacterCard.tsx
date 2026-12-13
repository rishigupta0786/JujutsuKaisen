import Image from "next/image";
import Link from "next/link";
import TiltCard from "./TiltCard";
import type { CharacterSummary } from "@/lib/characters";
import { accentStyle } from "@/lib/accent";
import { cn } from "@/lib/utils";

const statusDot: Record<string, string> = {
  Alive: "bg-emerald-400 shadow-[0_0_10px_#34d399]",
  Deceased: "bg-crimson shadow-[0_0_10px_var(--color-crimson)]",
};

export default function CharacterCard({ c, index }: { c: CharacterSummary; index: number }) {
  const parts = c.name.split(" ");
  const last = parts.length > 1 ? parts[parts.length - 1] : c.name;
  const first = parts.length > 1 ? parts.slice(0, -1).join(" ") : "";
  const num = String(c.id).padStart(3, "0");

  return (
    <TiltCard
      max={12}
      className={cn("card poster rise", c.special && "card-special")}
      style={{ ...accentStyle(c), animationDelay: `${Math.min(index, 12) * 45}ms` }}
    >
      <Link href={`/${c.id}`} className="absolute inset-0 z-20 rounded-[inherit]" aria-label={c.name} />

      {/* clipped backdrop: aurora, ghost name, big number, grid */}
      <div className="poster-bg" aria-hidden>
        <span className="poster-swirl" />
        <span className="poster-ghost">{last}</span>
        <span className="poster-num">{num}</span>
      </div>

      {/* character breaks out of the frame */}
      <div className="poster-figure tilt-layer [--z:70px]">
        <Image
          src={c.image}
          alt=""
          fill
          sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, (max-width:1280px) 30vw, 22vw"
          className="bob object-contain object-bottom drop-shadow-[0_18px_24px_rgba(0,0,0,.65)]"
        />
      </div>

      {/* info */}
      <div className="poster-info tilt-layer [--z:40px]">
        <div className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.25em]">
          <i className={cn("size-1.5 rounded-full", statusDot[c.status] ?? "bg-bone/40")} />
          <span className="text-bone/70">{c.status}</span>
          <span className="ml-auto index">№{num}</span>
        </div>
        <h2 className="mt-2 leading-none">
          {first && <span className="block truncate text-xs uppercase tracking-[0.3em] text-bone/60">{first}</span>}
          <span className="mt-1 block truncate font-newfont text-3xl text-white">{last}</span>
        </h2>
        <div className="mt-3 flex items-center gap-2 text-[0.65rem] uppercase tracking-wider">
          <span className="chip">{c.species}</span>
          <span className={cn("chip", c.special && "chip-hot")}>{c.grade}</span>
          <span className="go ml-auto">Open →</span>
        </div>
      </div>
    </TiltCard>
  );
}

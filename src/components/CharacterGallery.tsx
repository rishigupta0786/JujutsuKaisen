"use client";

import { useMemo, useState } from "react";
import CharacterCard from "./CharacterCard";
import type { CharacterSummary, Kind } from "@/lib/characters";
import { cn } from "@/lib/utils";

const tabs: { value: "all" | Kind; label: string }[] = [
  { value: "all", label: "All" },
  { value: "human", label: "Humans" },
  { value: "cursed", label: "Cursed Spirits" },
  { value: "other", label: "Other" },
];

export default function CharacterGallery({ characters }: { characters: CharacterSummary[] }) {
  const [kind, setKind] = useState<"all" | Kind>("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return characters.filter(
      (c) =>
        (kind === "all" || c.kind === kind) &&
        (!q || [c.name, c.species, c.grade, c.status].some((f) => f.toLowerCase().includes(q))),
    );
  }, [characters, kind, query]);

  return (
    <section id="roster" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-32 pt-10 sm:px-8">
      <div className="mb-10 flex flex-col items-stretch justify-between gap-4 md:flex-row md:items-center">
        <div role="tablist" className="glass flex flex-wrap gap-1 self-start rounded-full p-1">
          {tabs.map((t) => (
            <button
              key={t.value}
              role="tab"
              aria-selected={kind === t.value}
              onClick={() => setKind(t.value)}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm transition-colors",
                kind === t.value ? "bg-crimson text-white" : "text-bone/60 hover:text-bone",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search name, grade, status…"
          aria-label="Search characters"
          className="glass w-full rounded-full px-5 py-2.5 text-sm outline-none placeholder:text-bone/40 focus:ring-2 focus:ring-crimson/60 md:max-w-sm"
        />
      </div>

      <p className="mb-6 text-xs uppercase tracking-[0.3em] text-bone/40">
        {visible.length} of {characters.length}
      </p>

      {visible.length ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-16 pt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((c, i) => (
            <CharacterCard key={c.id} c={c} index={i} />
          ))}
        </div>
      ) : (
        <p className="py-24 text-center text-bone/50">No one matches that. Try another search.</p>
      )}
    </section>
  );
}

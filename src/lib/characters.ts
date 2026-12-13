import fs from "node:fs";
import path from "node:path";
import { cache } from "react";

export type Kind = "human" | "cursed" | "other";

export interface CharacterSummary {
  id: number;
  name: string;
  image: string;
  kind: Kind;
  species: string;
  grade: string;
  special: boolean;
  status: string;
}

export interface Character extends CharacterSummary {
  age: string;
  gender: string;
  birthday: string;
  appearance: string[];
  personality: string[];
  abilities: string[];
}

interface RawCharacter {
  id: number;
  name: string;
  species: string | null;
  birthday: string | null;
  gender: string | null;
  age: string[] | null;
  status: string | null;
  grade: string | null;
  appearance: string | null;
  personality: string | null;
  abilities: string | null;
  image_url: string;
}

const clean = (v?: string | null) => (v ?? "").trim();

const paragraphs = (v?: string | null) =>
  clean(v)
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

function normalizeGrade(raw?: string | null) {
  const g = clean(raw);
  if (!g) return "Ungraded";
  if (/^special/i.test(g)) return "Special Grade";
  return g.replace(/^semi[\s-]*grade/i, "Semi-Grade");
}

function normalize(r: RawCharacter): Character {
  const species = clean(r.species);
  const kind: Kind = !r.species ? "cursed" : species.toLowerCase() === "human" ? "human" : "other";
  const grade = normalizeGrade(r.grade);
  return {
    id: r.id,
    name: clean(r.name),
    image: r.image_url,
    kind,
    species: kind === "cursed" ? "Cursed Spirit" : species || "Unknown",
    grade,
    special: grade === "Special Grade",
    status: clean(r.status) || "Unknown",
    age: (r.age ?? []).map(clean).filter(Boolean).join(" / ") || "Unknown",
    gender: clean(r.gender) || "Unknown",
    birthday: clean(r.birthday) || "Unknown",
    appearance: paragraphs(r.appearance),
    personality: paragraphs(r.personality),
    abilities: paragraphs(r.abilities),
  };
}

export const getCharacters = cache((): Character[] => {
  const file = path.join(process.cwd(), "public", "asset", "JJKdata.json");
  const raw = JSON.parse(fs.readFileSync(file, "utf8")) as { data: RawCharacter[] };
  return raw.data.map(normalize);
});

export function getCharacter(id: number) {
  const all = getCharacters();
  const index = all.findIndex((c) => c.id === id);
  if (index === -1) return null;
  return {
    character: all[index],
    prev: all[(index - 1 + all.length) % all.length],
    next: all[(index + 1) % all.length],
  };
}

export function toSummary(c: Character): CharacterSummary {
  return {
    id: c.id,
    name: c.name,
    image: c.image,
    kind: c.kind,
    species: c.species,
    grade: c.grade,
    special: c.special,
    status: c.status,
  };
}

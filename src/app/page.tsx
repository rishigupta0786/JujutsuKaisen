import CharacterGallery from "@/components/CharacterGallery";
import Hero from "@/components/Hero";
import { getCharacters, toSummary } from "@/lib/characters";

export default function Home() {
  const all = getCharacters();
  return (
    <>
      <Hero
        total={all.length}
        sorcerers={all.filter((c) => c.kind === "human").length}
        spirits={all.filter((c) => c.kind === "cursed").length}
      />
      <CharacterGallery characters={all.map(toSummary)} />
    </>
  );
}

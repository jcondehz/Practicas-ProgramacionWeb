import React from "react";
import CharacterCard from "./CharacterCard";
import { Character } from "@/types/Character";

export default function CharacterList({ data }: { data: Character[] }) {
  if (!data || data.length === 0) return <p>No hay personajes para mostrar.</p>;

  return (
    <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", }}>
      {data.map((p, idx) => (
        <CharacterCard key={p.url ?? `${p.name}-${idx}`} char={p} />
      ))}
    </div>
  );
}

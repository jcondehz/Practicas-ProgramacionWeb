import React from "react";
import { Character } from "@/types/Character";

export default function CharacterCard({ char }: { char: Character }) {
  return (
    <article
      style={{
        border: "1px solid #191919",
        borderRadius: 10,
        padding: 20,
        background: "#b2b2b2",
      }}
    >
      <h1>
        {char.name}
      </h1>
      <h3>
        Gender: {char.gender ?? "unknown"}
      </h3>
      <h3>
        Birth: {char.birth_year ?? "-"}
      </h3>
      <h3>
        Height: {char.height ?? "-"} cm
      </h3>
      <h3>
        Mass: {char.mass ?? "-"} kg
      </h3>
    </article>
  );
}

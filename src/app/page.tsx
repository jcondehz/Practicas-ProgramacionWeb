"use client";

import React, { useEffect, useState } from "react";
import CharacterList from "../components/CharacterList";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import { Character } from "@/types/Character";

export default function Home() {
  const [data, setData] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [nextUrl, setNextUrl] = useState<string | null>(
    "https://swapi.dev/api/people/",
  );

  useEffect(() => {
    async function fetchCharacters(url: string) {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        setData([...data, ...json.results]);
        setNextUrl(json.next || null);
      } catch (err: any) {
        setError(err?.message ?? "Error desconocido");
      } finally {
        setLoading(false);
      }
    }

    if (nextUrl) {
      fetchCharacters(nextUrl);
    }
  }, []);

  async function loadNextPage() {
    if (!nextUrl || loading) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(nextUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      setData((prev) => [...prev, ...(json.results || [])]);
      setNextUrl(json.next || null);
    } catch (err: any) {
      setError(err?.message ?? "Error desconocido");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ padding: 20 }}>
      <h1
        style={{
          textAlign: "center",
          fontSize: "42",
          color: "#FFE81F",
          textShadow: "0 0 8px rgba(255,232,31,0.6)",
        }}
      >
        Biblioteca Star Wars
      </h1>
      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && <CharacterList data={data} />}
      <div style={{ textAlign: "center", marginTop: 12 }}>
        <button style = {{background: "#b2b2b2"}} onClick={loadNextPage} disabled={loading || !nextUrl}>
          Mostrar más
        </button>
      </div>
    </main>
  );
}

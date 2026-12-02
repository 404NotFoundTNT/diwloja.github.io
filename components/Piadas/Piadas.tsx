"use client";

import useSWR from "swr";
import { Joke } from "@/models/interfaces";

const URL = "https://jokes.pw.deisi.ulusofona.pt/api/jokes/";
const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function FetchJokes() {
  const { data, error, isLoading } = useSWR<Joke[]>(URL, fetcher);

  if (error) return <p>Erro ao carregar</p>;
  if (isLoading) return <p>A carregar...</p>;
  if (!data) return <p>Sem jokes</p>;

  return (
    <div className="bg-blue-200 rounded-3xl p-6">
      {data.map((joke) => (
        <div key={joke.id} className="bg-yellow-400 rounded-3xl p-6 mb-3">
          <h3 className="font-bold mb-3">{joke.setup}</h3>
          <p>{joke.punchline}</p>
        </div>
      ))}
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";

const MIN = 0;
const MAX = 10;

export default function Contador() {
  const [valor, setValor] = useState(0);
  const [historico, setHistorico] = useState<number[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    const valorGuardado = localStorage.getItem("contador");

    if (valorGuardado !== null) {
      const numero = Number(valorGuardado);

      if (!Number.isNaN(numero)) {
        setValor(Math.min(Math.max(numero, MIN), MAX));
      }
    }

    const historicoGuardado = localStorage.getItem("contadorHistorico");

    if (historicoGuardado !== null) {
      try {
        const lista = JSON.parse(historicoGuardado);

        if (Array.isArray(lista)) {
          setHistorico(lista);
        }
      } catch {
        setHistorico([]);
      }
    }

    setCarregado(true);
  }, []);

  useEffect(() => {
    if (!carregado) return;

    localStorage.setItem("contador", valor.toString());
    localStorage.setItem("contadorHistorico", JSON.stringify(historico));
  }, [valor, historico, carregado]);

  function incrementar() {
    if (valor < MAX) {
      setHistorico((anterior) => [...anterior, valor + 1]);
      setValor(valor + 1);
    }
  }

  function decrementar() {
    if (valor > MIN) {
      setHistorico((anterior) => [...anterior, valor - 1]);
      setValor(valor - 1);
    }
  }

  function reset() {
    setHistorico((anterior) => [...anterior, 0]);
    setValor(0);
  }

  const cor =
    valor <= 3 ? "red" :
    valor <= 7 ? "orange" :
    "green";

  return (
    <section className="bg-blue-100 text-gray-900 rounded-2xl p-6 max-w-md">
      <p style={{ color: cor, fontSize: "2rem" }}>
        Valor atual: {valor}
      </p>
        <div className="flex gap-2 my-4">
            <button
                onClick={decrementar}
                disabled={valor === MIN}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
            >
                Decrementar
            </button>

            <button
                onClick={incrementar}
                disabled={valor === MAX}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed"
            >
                Incrementar
            </button>

            <button
                onClick={reset}
                className="px-4 py-2 rounded-lg bg-gray-700 text-white hover:bg-gray-800" >
                Reset
            </button>
         </div>

        <h2 className="text-xl font-semibold mt-4">Histórico</h2>
        <ul className="list-disc pl-6 mt-2">
            {historico.map((item, index) => (
            <li key={index}>{item}</li>
            ))}
      </ul>
    </section>
  );
}
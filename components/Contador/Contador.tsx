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
    <section>
      <p style={{ color: cor, fontSize: "2rem" }}>
        Valor atual: {valor}
      </p>

      <button onClick={decrementar} disabled={valor === MIN}>
        Decrementar
      </button>

      <button onClick={incrementar} disabled={valor === MAX}>
        Incrementar
      </button>

      <button onClick={reset}>
        Reset
      </button>

      <h2>Histórico</h2>

      <ul>
        {historico.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
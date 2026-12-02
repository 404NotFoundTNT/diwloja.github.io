"use client";

import { useState } from "react";

type Tarefa = {
  id: number;
  texto: string;
  categoria: string;
};

const CATEGORIAS = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "SQL",
];

export default function InputPage() {
  const [texto, setTexto] = useState("");
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [idEmEdicao, setIdEmEdicao] = useState<number | null>(null);

  function inserirTarefa() {
    if (texto.trim() === "") {
      return;
    }

    if (idEmEdicao !== null) {
      setTarefas((tarefasAnteriores) =>
        tarefasAnteriores.map((tarefa) =>
          tarefa.id === idEmEdicao
            ? { ...tarefa, texto: texto.trim(), categoria }
            : tarefa
        )
      );

      setIdEmEdicao(null);
    } else {
      const novaTarefa: Tarefa = {
        id: Date.now(),
        texto: texto.trim(),
        categoria,
      };

      setTarefas((tarefasAnteriores) => [...tarefasAnteriores, novaTarefa]);
    }

    setTexto("");
  }

  function editarTarefa(id: number) {
    const tarefa = tarefas.find((tarefa) => tarefa.id === id);

    if (!tarefa) {
      return;
    }

    setTexto(tarefa.texto);
    setCategoria(tarefa.categoria);
    setIdEmEdicao(id);
  }

  function apagarTarefa(id: number) {
    setTarefas((tarefasAnteriores) =>
      tarefasAnteriores.filter((tarefa) => tarefa.id !== id)
    );

    if (idEmEdicao === id) {
      setIdEmEdicao(null);
      setTexto("");
    }
  }

  return (
    <section>
      <h2>Texto</h2>

      <input
        type="text"
        value={texto}
        onChange={(evento) => setTexto(evento.target.value)}
        placeholder="Escreve algo..."
      />

      <p>Texto digitado: {texto}</p>

      <h2>Categoria</h2>

      <select
        value={categoria}
        onChange={(evento) => setCategoria(evento.target.value)}
      >
        {CATEGORIAS.map((opcao) => (
          <option key={opcao} value={opcao}>
            {opcao}
          </option>
        ))}
      </select>

      <h2>Tarefas</h2>

      <button onClick={inserirTarefa}>
        {idEmEdicao === null ? "Inserir" : "Guardar alterações"}
      </button>

      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id}>
            {tarefa.texto} — {tarefa.categoria}

            <button onClick={() => editarTarefa(tarefa.id)}>
              Editar
            </button>

            <button onClick={() => apagarTarefa(tarefa.id)}>
              Apagar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
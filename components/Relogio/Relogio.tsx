"use client";

import { useEffect, useState } from "react";

export default function Relogio() {
  const [hora, setHora] = useState<string | null>(null);

  useEffect(() => {
    function atualizar() {
      setHora(new Date().toLocaleTimeString("pt-PT"));
    }

    atualizar();
    const intervalo = setInterval(atualizar, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return <span className="font-mono">{hora ?? "--:--:--"}</span>;
}
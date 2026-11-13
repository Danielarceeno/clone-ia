"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega a biblioteca só no navegador, em um chunk separado, para não pesar
// no bundle inicial nem atrasar a hidratação.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar, { passive: true });
    return () => window.removeEventListener("resize", atualizar);
  }, [terminou]);

  if (terminou || !tamanho) return null;

  return (
    <Confetti
      width={tamanho.width}
      height={tamanho.height}
      recycle={false}
      numberOfPieces={500}
      onConfettiComplete={() => setTerminou(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none" }}
    />
  );
}

"use client";

import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Teste } from "@/lib/data";
import Questao from "./Questoes";

export default function Quiz({ teste }: { teste: Teste }) {
  const [i, setI] = useState(0);
  const [resultado, setResultado] = useState<boolean | null>(null);
  const [pontos, setPontos] = useState(0);
  const [fim, setFim] = useState(false);
  const [recorde, setRecorde] = useState<number | null>(null);
  const chave = `recorde-${teste.id}`;

  useEffect(() => {
    try {
      const r = localStorage.getItem(chave);
      if (r) setRecorde(Number(r));
    } catch {}
  }, [chave]);

  const p = teste.perguntas[i];
  const total = teste.perguntas.length;

  function verificar(ok: boolean) {
    if (resultado !== null) return;
    setResultado(ok);
    if (ok) setPontos((x) => x + 1);
  }

  function seguinte() {
    if (i + 1 >= total) {
      const final = pontos;
      try {
        if (recorde === null || final > recorde) {
          localStorage.setItem(chave, String(final));
          setRecorde(final);
        }
      } catch {}
      setFim(true);
    } else {
      setI(i + 1);
      setResultado(null);
    }
  }

  function reiniciar() {
    setI(0); setResultado(null); setPontos(0); setFim(false);
  }

  if (fim) {
    const perfeito = pontos === total;
    return (
      <Card padding={6} className="text-center">
        <div className="text-6xl">{perfeito ? "🏆" : pontos >= total / 2 ? "👏" : "💪"}</div>
        <h2 className="display text-6xl mt-4">
          {pontos} / {total}
        </h2>
        <p className="text-muted mt-2">
          {perfeito ? "Perfeito! Golaço!" : pontos >= total / 2 ? "Bom trabalho! Tenta outra vez para melhorar." : "Continua a treinar, tu consegues!"}
        </p>
        <p className="text-accent mt-1">Recorde: {recorde ?? pontos} / {total}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button label="Tentar outra vez" variant="primary" onClick={reiniciar} />
          <Link href="/testes" className="rounded-full border border-line px-6 py-3 font-semibold">
            Mais testes
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <Card padding={6}>
      <div className="flex justify-between text-sm text-muted">
        <span>Pergunta {i + 1} de {total}</span>
        <span>Pontos: {pontos}</span>
      </div>
      <div className="mt-2 h-2 rounded-full bg-surface-2 overflow-hidden">
        <div className="h-full bg-accent transition-all" style={{ width: `${(i / total) * 100}%` }} />
      </div>

      <Questao key={i} p={p} resultado={resultado} verificar={verificar} />

      {resultado !== null && (
        <div className="mt-6">
          <p className={`mb-2 font-semibold ${resultado ? "text-accent" : "text-red-400"}`}>
            {resultado ? "✅ Certo!" : "❌ Não é bem isso."}
          </p>
          {p.explicacao && <p className="text-muted mb-4">💡 {p.explicacao}</p>}
          <Button
            label={i + 1 >= total ? "Ver resultado" : "Seguinte"}
            variant="primary"
            onClick={seguinte}
          />
        </div>
      )}
    </Card>
  );
}

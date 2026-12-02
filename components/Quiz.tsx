"use client";

import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Teste } from "@/lib/data";
import Questao from "./Questoes";
import ListaTentativas from "./ListaTentativas";
import { guardarTentativa, lerTentativas, type Tentativa } from "@/lib/historico";

type Resp = { feito: boolean; ok: boolean };
type Fase = "fazer" | "resultado" | "rever";

export default function Quiz({ teste }: { teste: Teste }) {
  const total = teste.perguntas.length;
  const [ronda, setRonda] = useState(0); // muda a cada nova tentativa, para recomeçar do zero
  const [i, setI] = useState(0);
  const [respostas, setRespostas] = useState<Resp[]>(() => Array.from({ length: total }, () => ({ feito: false, ok: false })));
  const [fase, setFase] = useState<Fase>("fazer");
  const [pontos, setPontos] = useState(0);
  const [recorde, setRecorde] = useState<number | null>(null);
  const [tentativas, setTentativas] = useState<Tentativa[]>([]);
  const chave = `recorde-${teste.id}`;

  useEffect(() => {
    try {
      const r = localStorage.getItem(chave);
      if (r) setRecorde(Number(r));
    } catch {}
    setTentativas(lerTentativas(teste.id));
  }, [chave, teste.id]);

  const feitas = respostas.filter((r) => r.feito).length;
  const emFalta = total - feitas;
  const aFazer = fase === "fazer";

  function finalizar() {
    if (!aFazer) return;
    if (emFalta > 0) {
      const msg = emFalta === 1 ? "Ainda falta 1 resposta. Queres mesmo finalizar?" : `Ainda faltam ${emFalta} respostas. Queres mesmo finalizar?`;
      if (!window.confirm(msg)) return;
    }
    const final = respostas.filter((r) => r.feito && r.ok).length;
    setPontos(final);
    try {
      if (recorde === null || final > recorde) {
        localStorage.setItem(chave, String(final));
        setRecorde(final);
      }
    } catch {}
    setTentativas(guardarTentativa(teste.id, { data: new Date().toISOString(), pontos: final, total }));
    setFase("resultado");
  }

  function reiniciar() {
    setRonda((r) => r + 1);
    setI(0);
    setRespostas(Array.from({ length: total }, () => ({ feito: false, ok: false })));
    setPontos(0);
    setFase("fazer");
  }

  function ir(n: number) {
    setI(Math.min(Math.max(n, 0), total - 1));
  }

  const perfeito = pontos === total;
  const nota = (k: number) => respostas[k].feito && respostas[k].ok;

  return (
    <Card padding={6}>
      {fase === "resultado" && (
        <div className="text-center">
          <div className="text-6xl">{perfeito ? "🏆" : pontos >= total / 2 ? "👏" : "💪"}</div>
          <h2 className="display text-6xl mt-4">
            {pontos} / {total}
          </h2>
          <p className="text-muted mt-2">
            {perfeito ? "Perfeito! Golaço!" : pontos >= total / 2 ? "Bom trabalho! Tenta outra vez para melhorar." : "Continua a treinar, tu consegues!"}
          </p>
          <p className="text-accent mt-1">Recorde: {recorde ?? pontos} / {total}</p>
          {tentativas.length > 0 && (
            <div className="mt-6 text-left">
              <h3 className="etiqueta mb-1">As tuas tentativas neste teste</h3>
              <ListaTentativas lista={tentativas} limite={5} />
            </div>
          )}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button label="Rever as respostas" variant="primary" onClick={() => { setI(0); setFase("rever"); }} />
            <Button label="Tentar outra vez" variant="secondary" onClick={reiniciar} />
            <Link href="/testes" className="rounded-full border border-line px-6 py-3 font-semibold">
              Mais testes
            </Link>
          </div>
        </div>
      )}

      <div hidden={fase === "resultado"}>
        <div className="flex justify-between text-sm text-muted">
          <span>Pergunta {i + 1} de {total}</span>
          <span>{aFazer ? `Respondidas: ${feitas} de ${total}` : `Pontos: ${pontos} de ${total}`}</span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Ir para a pergunta">
          {respostas.map((_, k) => {
            const cor = aFazer
              ? respostas[k].feito ? "bg-accent text-[color:var(--on-accent)] border-accent" : "bg-surface-2 border-line"
              : nota(k) ? "border-green-500 bg-green-500/20" : "border-red-400 bg-red-400/20";
            return (
              <button
                key={k}
                onClick={() => ir(k)}
                aria-label={`Pergunta ${k + 1}${aFazer ? (respostas[k].feito ? ", respondida" : ", por responder") : nota(k) ? ", certa" : ", errada"}`}
                aria-current={k === i ? "step" : undefined}
                className={`h-8 min-w-8 cursor-pointer rounded-lg border px-2 text-sm font-semibold transition ${cor} ${k === i ? "ring-2 ring-accent ring-offset-2 ring-offset-[var(--surface)]" : ""}`}
              >
                {k + 1}
              </button>
            );
          })}
        </div>

        {teste.perguntas.map((p, k) => (
          <div key={`${ronda}-${k}`} hidden={k !== i}>
            <Questao
              p={p}
              resultado={aFazer ? null : nota(k)}
              onResposta={(r) =>
                setRespostas((prev) => (prev[k].feito === r.feito && prev[k].ok === r.ok ? prev : prev.map((x, j) => (j === k ? r : x))))
              }
            />
            {!aFazer && (
              <div className="mt-6">
                <p className={`mb-2 font-semibold ${nota(k) ? "text-accent" : "text-red-400"}`}>
                  {!respostas[k].feito ? "⚠️ Ficou por responder." : nota(k) ? "✅ Certo!" : "❌ Não é bem isso."}
                </p>
                {p.explicacao && <p className="text-muted">💡 {p.explicacao}</p>}
              </div>
            )}
          </div>
        ))}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
          <div className="flex gap-2">
            <Button label="← Anterior" variant="secondary" isDisabled={i === 0} onClick={() => ir(i - 1)} />
            <Button label="Seguinte →" variant="secondary" isDisabled={i === total - 1} onClick={() => ir(i + 1)} />
          </div>
          {aFazer ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className={emFalta > 0 ? "text-muted" : "text-accent font-semibold"} aria-live="polite">
                {emFalta === 0 ? "✓ Todas respondidas" : emFalta === 1 ? "Falta 1 resposta" : `Faltam ${emFalta} respostas`}
              </span>
              <Button label="Finalizar" variant="primary" onClick={finalizar} />
            </div>
          ) : (
            <Button label="Ver resultado" variant="primary" onClick={() => setFase("resultado")} />
          )}
        </div>
      </div>
    </Card>
  );
}

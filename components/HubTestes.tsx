"use client";

import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, ClipboardCheck, Trophy } from "lucide-react";
import Icone from "./Icone";
import ListaTentativas from "./ListaTentativas";
import { testes as todos } from "@/lib/data";
import { lerTentativas, type Tentativa } from "@/lib/historico";

// Os obrigatórios aparecem primeiro
const testes = [...todos].sort((a, b) => Number(!!b.obrigatorio) - Number(!!a.obrigatorio));

export default function HubTestes() {
  const [filtro, setFiltro] = useState<string>("Todas");
  const [recordes, setRecordes] = useState<Record<string, number>>({});
  const [historico, setHistorico] = useState<Record<string, Tentativa[]>>({});

  useEffect(() => {
    try {
      const r: Record<string, number> = {};
      testes.forEach((t) => {
        const v = localStorage.getItem(`recorde-${t.id}`);
        if (v !== null) r[t.id] = Number(v);
      });
      setRecordes(r);
    } catch {}
    const h: Record<string, Tentativa[]> = {};
    testes.forEach((t) => {
      const l = lerTentativas(t.id);
      if (l.length) h[t.id] = l;
    });
    setHistorico(h);
  }, []);

  const disciplinas = useMemo(() => ["Todas", "Obrigatórios", ...Array.from(new Set(testes.map((t) => t.disciplina)))], []);
  const visiveis = testes.filter((t) => filtro === "Todas" || (filtro === "Obrigatórios" ? t.obrigatorio : t.disciplina === filtro));

  const feitos = testes.filter((t) => recordes[t.id] !== undefined).length;
  const obrigatorios = testes.filter((t) => t.obrigatorio);
  const obrigatoriosFeitos = obrigatorios.filter((t) => recordes[t.id] !== undefined).length;
  const comHistorico = testes.filter((t) => historico[t.id]?.length);
  const perfeitos = testes.filter((t) => recordes[t.id] === t.perguntas.length).length;

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          [`${obrigatoriosFeitos}/${obrigatorios.length}`, "obrigatórios feitos"],
          [`${feitos}/${testes.length}`, "já experimentados"],
          [String(perfeitos), "com nota máxima"],
        ].map(([n, l]) => (
          <Card key={l} padding={5}>
            <div className="num text-5xl leading-none text-accent">{n}</div>
            <div className="etiqueta mt-2">{l}</div>
          </Card>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {disciplinas.map((d) => (
          <Button
            key={d}
            label={d}
            size="sm"
            onClick={() => setFiltro(d)}
            aria-pressed={filtro === d}
            variant={filtro === d ? "primary" : "secondary"}
          />
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visiveis.map((t) => {
          const rec = recordes[t.id];
          const total = t.perguntas.length;
          return (
            <Link
              key={t.id}
              href={`/testes/${t.id}`}
              className="cartao group p-6 flex flex-col gap-5 transition hover:-translate-y-1 hover:border-[color:var(--c)]"
              style={{ ["--c" as string]: t.cor }}
            >
              <div className="flex items-start justify-between">
                <span className="subject-icon !size-14">
                  <Icone nome={t.icone} size={28} />
                </span>
                {t.obrigatorio && (
                  <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${rec !== undefined ? "bg-surface-2 text-muted" : "bg-accent text-[color:var(--on-accent)]"}`}>
                    {rec !== undefined ? "Obrigatório · feito" : "Obrigatório"}
                  </span>
                )}
                {rec === total ? (
                  <Trophy className="text-accent-2" size={22} />
                ) : (
                  <ArrowUpRight className="text-muted transition group-hover:text-[color:var(--c)]" />
                )}
              </div>
              <div>
                <div className="etiqueta !text-[0.65rem] !text-[var(--subject-ink)]">{t.disciplina}</div>
                {t.preparacao && <div className="mt-1.5 inline-block rounded-md border border-[color:var(--subject-ink)] px-2 py-0.5 text-xs font-semibold text-[var(--subject-ink)]">📝 Preparação para o teste</div>}
                <h3 className="display text-3xl leading-[0.95] mt-1.5">{t.titulo}</h3>
              </div>
              <div className="mt-auto">
                <div className="flex gap-1">
                  {t.perguntas.map((_, i) => (
                    <span key={i} className="h-1.5 flex-1 rounded-full" style={{ background: rec !== undefined && i < rec ? "var(--subject-ink)" : "var(--line)" }} />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-sm text-muted">
                  <span>{total} perguntas</span>
                  <span>{rec !== undefined ? `Recorde ${rec}/${total}` : "Ainda não feito"}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    
      <section className="mt-12" aria-labelledby="historico-title">
        <h2 id="historico-title" className="flex items-center gap-2 text-xl font-semibold">
          <ClipboardCheck size={22} className="text-accent" aria-hidden /> Tentativas e pontuações
        </h2>
        {comHistorico.length === 0 ? (
          <p className="mt-3 text-muted">Ainda não há tentativas. Quando fizeres um teste, a pontuação aparece aqui.</p>
        ) : (
          <div className="mt-4 grid gap-3">
            {comHistorico.map((t) => {
              const lista = historico[t.id];
              const melhor = Math.max(...lista.map((x) => x.pontos));
              return (
                <details key={t.id} open className="cartao group p-0 open:pb-2">
                  <summary className="flex cursor-pointer list-none items-center gap-4 p-4" style={{ ["--c" as string]: t.cor }}>
                    <span className="subject-icon"><Icone nome={t.icone} size={20} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-tight">{t.titulo}</span>
                      <span className="block text-sm text-muted">
                        {t.disciplina} · {lista.length} {lista.length === 1 ? "tentativa" : "tentativas"} · melhor {melhor}/{t.perguntas.length}
                      </span>
                    </span>
                    <ChevronDown size={20} className="text-muted transition group-open:rotate-180" aria-hidden />
                  </summary>
                  <div className="px-4 pb-3"><ListaTentativas lista={lista} /></div>
                </details>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}

"use client";

import { formatarData, type Tentativa } from "@/lib/historico";

// Tabela simples: n.º da tentativa, data e pontuação. Recebe a lista com a mais recente primeiro.
export default function ListaTentativas({ lista, limite }: { lista: Tentativa[]; limite?: number }) {
  const visiveis = limite ? lista.slice(0, limite) : lista;
  const melhor = Math.max(...lista.map((t) => t.pontos / (t.total || 1)));
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="etiqueta !text-[0.65rem]">
          <th className="py-2 pr-3 font-semibold">Tentativa</th>
          <th className="py-2 pr-3 font-semibold">Data</th>
          <th className="py-2 pr-3 font-semibold text-right">Pontuação</th>
          <th className="py-2 font-semibold text-right">%</th>
        </tr>
      </thead>
      <tbody>
        {visiveis.map((t, i) => {
          const pct = Math.round((t.pontos / (t.total || 1)) * 100);
          const top = t.pontos / (t.total || 1) === melhor;
          return (
            <tr key={t.data + i} className="border-t border-line">
              <td className="py-2 pr-3 num">{lista.length - i}.ª</td>
              <td className="py-2 pr-3 text-muted">{formatarData(t.data)}</td>
              <td className={`py-2 pr-3 text-right num ${top ? "text-accent" : ""}`}>{t.pontos} / {t.total}{top ? " ★" : ""}</td>
              <td className="py-2 text-right num">{pct}%</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

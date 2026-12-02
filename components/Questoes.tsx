"use client";

import { Button } from "@astryxdesign/core/Button";
import { useMemo, useState } from "react";
import type { Pergunta } from "@/lib/data";
import Figura, { Angulo, BarraFracao, Tabuleiro } from "./Figura";

// Cada tipo de exercício é um componente. Todos recebem:
//  - p: a pergunta
//  - resultado: null enquanto o Tomás ainda não verificou; depois true/false
//  - verificar(ok): chamado quando ele carrega em "Verificar"

type Props<T> = { p: T; resultado: boolean | null; verificar: (ok: boolean) => void };
type De<K extends string> = Extract<Pergunta, { tipo: K }>;

const CAIXA = "rounded-2xl border border-line bg-surface-2 px-4 py-3";
const CERTO = "border-green-500 bg-green-500/15";
const ERRADO = "border-red-400 bg-red-400/15";

// Mistura sempre da mesma maneira (evita diferenças entre servidor e browser)
function misturar<T>(lista: T[], semente: string): T[] {
  let h = 0;
  for (const c of semente) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const a = lista.map((x, i) => ({ x, i }));
  const rnd = () => {
    h = (h * 1664525 + 1013904223) >>> 0;
    return h / 4294967296;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.map((o) => o.x);
}

function tirarAcentos(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "");
}
function limpar(s: string) {
  return tirarAcentos(s).toLowerCase().replace(/[.,;!?"“”']/g, "").replace(/\s+/g, " ").trim();
}
function lerNumero(s: string): number {
  const t = s.replace(/\s/g, "").replace("€", "").replace("−", "-").replace(",", ".");
  return t === "" ? NaN : Number(t);
}
function mostrarNumero(n: number) {
  return String(n).replace(".", ",");
}

function BotaoVerificar({ pronto, onClick }: { pronto: boolean; onClick: () => void }) {
  return (
    <div className="mt-6">
      <Button label="Verificar" variant="primary" isDisabled={!pronto} onClick={onClick} />
    </div>
  );
}

// ---------- Escolha múltipla ----------

function Escolha({ p, resultado, verificar }: Props<Extract<Pergunta, { opcoes: string[] }>>) {
  const [escolha, setEscolha] = useState<number | null>(null);
  return (
    <div className="mt-6 grid gap-3">
      {p.opcoes.map((o, n) => {
        const certa = resultado !== null && n === p.certa;
        const errada = escolha === n && n !== p.certa && resultado !== null;
        return (
          <button
            key={n}
            onClick={() => {
              if (resultado !== null) return;
              setEscolha(n);
              verificar(n === p.certa);
            }}
            disabled={resultado !== null}
            className={`text-left rounded-2xl border px-5 py-4 text-lg transition cursor-pointer ${
              certa ? "border-accent bg-accent/20" : errada ? "border-red-400 bg-red-400/20" : "border-line bg-surface-2 hover:border-accent"
            }`}
          >
            {o} {certa && "✅"} {errada && "❌"}
          </button>
        );
      })}
    </div>
  );
}

// ---------- Problemas com resposta escrita ----------

type Parte = { texto: string; resposta: number; unidade?: string; tolerancia?: number };

function Escrita({ partes, resultado, verificar }: { partes: Parte[]; resultado: boolean | null; verificar: (ok: boolean) => void }) {
  const [valores, setValores] = useState<string[]>(() => partes.map(() => ""));
  const [oks, setOks] = useState<boolean[]>([]);
  const pronto = valores.every((v) => v.trim() !== "");

  function confirmar() {
    const r = partes.map((pt, i) => Math.abs(lerNumero(valores[i]) - pt.resposta) <= (pt.tolerancia ?? 0.0001));
    setOks(r);
    verificar(r.every(Boolean));
  }

  return (
    <div className="mt-6">
      <div className="grid gap-4">
        {partes.map((pt, i) => {
          const estado = resultado === null ? "" : oks[i] ? CERTO : ERRADO;
          return (
            <div key={i}>
              {pt.texto && <p className="mb-2 text-lg">{pt.texto}</p>}
              <div className="flex flex-wrap items-center gap-3">
                <input
                  inputMode="decimal"
                  autoComplete="off"
                  value={valores[i]}
                  disabled={resultado !== null}
                  onChange={(e) => setValores((v) => v.map((x, k) => (k === i ? e.target.value : x)))}
                  onKeyDown={(e) => e.key === "Enter" && pronto && resultado === null && confirmar()}
                  placeholder="A tua resposta"
                  aria-label={pt.texto || "Resposta"}
                  className={`${CAIXA} w-44 text-xl num border ${estado}`}
                />
                {pt.unidade && <span className="text-lg text-muted">{pt.unidade}</span>}
                {resultado !== null && !oks[i] && (
                  <span className="text-muted">
                    Resposta certa: <strong className="text-foreground">{mostrarNumero(pt.resposta)} {pt.unidade}</strong>
                  </span>
                )}
                {resultado !== null && oks[i] && <span>✅</span>}
              </div>
            </div>
          );
        })}
      </div>
      {resultado === null && <BotaoVerificar pronto={pronto} onClick={confirmar} />}
    </div>
  );
}

function Texto({ p, resultado, verificar }: Props<De<"texto">>) {
  const [v, setV] = useState("");
  const ok = p.aceitar.some((a) => limpar(a) === limpar(v));
  return (
    <div className="mt-6">
      <input
        value={v}
        disabled={resultado !== null}
        onChange={(e) => setV(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && v.trim() && resultado === null && verificar(ok)}
        placeholder={p.dica ?? "Escreve aqui"}
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
        aria-label="Resposta"
        className={`${CAIXA} w-full max-w-md text-xl border ${resultado === null ? "" : ok ? CERTO : ERRADO}`}
      />
      {resultado === false && (
        <p className="mt-3 text-muted">Resposta certa: <strong className="text-foreground">{p.aceitar[0]}</strong></p>
      )}
      {resultado === null && <BotaoVerificar pronto={v.trim() !== ""} onClick={() => verificar(ok)} />}
    </div>
  );
}

// ---------- Verdadeiro ou falso ----------

function VerdadeiroFalso({ p, resultado, verificar }: Props<De<"vf">>) {
  const [r, setR] = useState<(boolean | null)[]>(() => p.afirmacoes.map(() => null));
  const pronto = r.every((x) => x !== null);
  return (
    <div className="mt-6">
      <div className="grid gap-3">
        {p.afirmacoes.map((a, i) => {
          const certo = resultado !== null && r[i] === a.verdadeira;
          const errado = resultado !== null && r[i] !== a.verdadeira;
          return (
            <div key={i} className={`${CAIXA} flex flex-wrap items-center justify-between gap-3 border ${certo ? CERTO : errado ? ERRADO : "border-line"}`}>
              <span className="min-w-[200px] flex-1 text-lg">{a.texto}</span>
              <div className="flex gap-2">
                {[true, false].map((val) => (
                  <button
                    key={String(val)}
                    disabled={resultado !== null}
                    onClick={() => setR((x) => x.map((y, k) => (k === i ? val : y)))}
                    aria-pressed={r[i] === val}
                    className={`cursor-pointer rounded-full border px-4 py-1.5 font-semibold transition ${
                      r[i] === val ? "border-accent bg-accent text-[color:var(--on-accent)]" : "border-line hover:border-accent"
                    }`}
                  >
                    {val ? "Verdadeiro" : "Falso"}
                  </button>
                ))}
              </div>
              {errado && <span className="w-full text-sm text-muted">Era <strong>{a.verdadeira ? "verdadeiro" : "falso"}</strong>.</span>}
            </div>
          );
        })}
      </div>
      {resultado === null && <BotaoVerificar pronto={pronto} onClick={() => verificar(p.afirmacoes.every((a, i) => r[i] === a.verdadeira))} />}
    </div>
  );
}

// ---------- Associar (ligar) ----------

const CORES = ["#2459c4", "#d9822b", "#2e9e6b", "#a64fcf", "#d6456a", "#2a9bb5", "#8a7a1a", "#6a6a6a"];

function Associar({ p, resultado, verificar }: Props<De<"associar">>) {
  const n = p.pares.length;
  const direita = useMemo(() => misturar(p.pares.map((x, i) => ({ texto: x[1], i })), p.pergunta), [p]);
  // ligacao[i] = posição (na coluna da direita) ligada ao item i da esquerda
  const [ligacao, setLigacao] = useState<(number | null)[]>(() => Array(n).fill(null));
  const [sel, setSel] = useState<number | null>(null);
  const fechado = resultado !== null;

  function clicarEsq(i: number) {
    if (fechado) return;
    if (ligacao[i] !== null) {
      setLigacao((l) => l.map((x, k) => (k === i ? null : x)));
      setSel(i);
    } else setSel(sel === i ? null : i);
  }
  function clicarDir(j: number) {
    if (fechado) return;
    const dono = ligacao.indexOf(j);
    if (dono !== -1 && sel === null) {
      setLigacao((l) => l.map((x, k) => (k === dono ? null : x)));
      return;
    }
    if (sel === null) return;
    setLigacao((l) => l.map((x, k) => (k === sel ? j : x === j ? null : x)));
    setSel(null);
  }

  const pronto = ligacao.every((x) => x !== null);
  const ok = (i: number) => ligacao[i] !== null && direita[ligacao[i] as number].i === i;

  return (
    <div className="mt-6">
      <p className="mb-3 text-sm text-muted">Clica num item da esquerda e depois no que lhe corresponde, à direita.</p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        <div className="grid gap-2">
          {p.pares.map(([e], i) => (
            <button
              key={i}
              onClick={() => clicarEsq(i)}
              className={`${CAIXA} flex cursor-pointer items-center gap-2 text-left border transition ${
                fechado ? (ok(i) ? CERTO : ERRADO) : sel === i ? "border-accent ring-2 ring-accent" : "border-line hover:border-accent"
              }`}
            >
              {ligacao[i] !== null && <Marca cor={CORES[i % CORES.length]} num={i + 1} />}
              <span>{e}</span>
            </button>
          ))}
        </div>
        <div className="grid gap-2">
          {direita.map((d, j) => {
            const dono = ligacao.indexOf(j);
            return (
              <button
                key={j}
                onClick={() => clicarDir(j)}
                className={`${CAIXA} flex cursor-pointer items-center gap-2 text-left border transition ${
                  fechado && dono !== -1 ? (ok(dono) ? CERTO : ERRADO) : "border-line hover:border-accent"
                }`}
              >
                {dono !== -1 && <Marca cor={CORES[dono % CORES.length]} num={dono + 1} />}
                <span>{d.texto}</span>
              </button>
            );
          })}
        </div>
      </div>
      {fechado && resultado === false && (
        <ul className="mt-4 text-muted">
          {p.pares.map(([e, d], i) => (
            <li key={i}><strong className="text-foreground">{e}</strong> → {d}</li>
          ))}
        </ul>
      )}
      {!fechado && <BotaoVerificar pronto={pronto} onClick={() => verificar(p.pares.every((_, i) => ok(i)))} />}
    </div>
  );
}

function Marca({ cor, num }: { cor: string; num: number }) {
  return (
    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-sm font-bold text-white" style={{ background: cor }}>
      {num}
    </span>
  );
}

// ---------- Ordenar (arrastar ou usar as setas) ----------

function Ordenar({ p, resultado, verificar }: Props<De<"ordenar">>) {
  const inicial = useMemo(() => {
    let l = misturar(p.itens, p.pergunta);
    if (l.every((x, i) => x === p.itens[i])) l = [...l.slice(1), l[0]];
    return l;
  }, [p]);
  const [lista, setLista] = useState(inicial);
  const [arrasto, setArrasto] = useState<number | null>(null);
  const fechado = resultado !== null;

  function mover(de: number, para: number) {
    if (fechado || para < 0 || para >= lista.length) return;
    setLista((l) => {
      const c = [...l];
      const [x] = c.splice(de, 1);
      c.splice(para, 0, x);
      return c;
    });
  }

  return (
    <div className="mt-6">
      <p className="mb-3 text-sm text-muted">{p.dica ?? "Arrasta os itens ou usa as setas para os pôr por ordem."}</p>
      <ol className="grid gap-2">
        {lista.map((item, i) => {
          const certo = fechado && item === p.itens[i];
          const errado = fechado && item !== p.itens[i];
          return (
            <li
              key={item}
              draggable={!fechado}
              onDragStart={() => setArrasto(i)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (arrasto !== null) mover(arrasto, i);
                setArrasto(null);
              }}
              className={`${CAIXA} flex items-center gap-3 border ${fechado ? (certo ? CERTO : ERRADO) : "cursor-grab border-line"} ${errado ? "" : ""}`}
            >
              <span className="num w-6 text-center text-muted">{i + 1}</span>
              <span className="flex-1 text-lg">{item}</span>
              {!fechado && (
                <span className="flex gap-1">
                  <button aria-label="Subir" disabled={i === 0} onClick={() => mover(i, i - 1)} className="h-9 w-9 cursor-pointer rounded-full border border-line hover:border-accent disabled:opacity-30">↑</button>
                  <button aria-label="Descer" disabled={i === lista.length - 1} onClick={() => mover(i, i + 1)} className="h-9 w-9 cursor-pointer rounded-full border border-line hover:border-accent disabled:opacity-30">↓</button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {resultado === false && (
        <p className="mt-4 text-muted">Ordem certa: <strong className="text-foreground">{p.itens.join(" → ")}</strong></p>
      )}
      {!fechado && <BotaoVerificar pronto onClick={() => verificar(lista.every((x, i) => x === p.itens[i]))} />}
    </div>
  );
}

// ---------- Completar (lacunas) ----------

function Completar({ p, resultado, verificar }: Props<De<"completar">>) {
  const [esc, setEsc] = useState<number[]>(() => p.lacunas.map(() => -1));
  const partes = p.texto.split("___");
  const fechado = resultado !== null;
  return (
    <div className="mt-6">
      <p className="text-xl leading-[2.6rem]">
        {partes.map((t, i) => (
          <span key={i}>
            {t}
            {i < p.lacunas.length && (
              <select
                value={esc[i]}
                disabled={fechado}
                onChange={(e) => setEsc((x) => x.map((y, k) => (k === i ? Number(e.target.value) : y)))}
                aria-label={`Lacuna ${i + 1}`}
                className={`mx-1 rounded-xl border bg-surface-2 px-3 py-1.5 text-lg ${
                  fechado ? (esc[i] === p.lacunas[i].certa ? CERTO : ERRADO) : "border-line"
                }`}
              >
                <option value={-1}>escolhe…</option>
                {p.lacunas[i].opcoes.map((o, k) => (
                  <option key={k} value={k}>{o}</option>
                ))}
              </select>
            )}
          </span>
        ))}
      </p>
      {resultado === false && (
        <p className="mt-3 text-muted">
          Resposta certa: <strong className="text-foreground">{p.lacunas.map((l) => l.opcoes[l.certa]).join(" · ")}</strong>
        </p>
      )}
      {!fechado && (
        <BotaoVerificar pronto={esc.every((x) => x >= 0)} onClick={() => verificar(p.lacunas.every((l, i) => esc[i] === l.certa))} />
      )}
    </div>
  );
}

// ---------- Pintar frações ----------

function Pintar({ p, resultado, verificar }: Props<De<"pintar">>) {
  const [pint, setPint] = useState<number[]>([]);
  const fechado = resultado !== null;
  return (
    <div className="mt-6">
      <p className="mb-2 text-sm text-muted">Clica nas partes para as pintar (ou despintar).</p>
      <BarraFracao
        partes={p.partes}
        pintadas={pint}
        onParte={fechado ? undefined : (i) => setPint((x) => (x.includes(i) ? x.filter((y) => y !== i) : [...x, i]))}
      />
      <p className="mt-2 text-center num text-xl">{pint.length} de {p.partes} partes pintadas</p>
      {resultado === false && <p className="mt-3 text-center text-muted">Eram {p.pintadas} partes.</p>}
      {!fechado && <BotaoVerificar pronto={pint.length > 0} onClick={() => verificar(pint.length === p.pintadas)} />}
    </div>
  );
}

// ---------- Ajustar um ângulo ----------

function ExAngulo({ p, resultado, verificar }: Props<De<"angulo">>) {
  const [g, setG] = useState(90);
  const fechado = resultado !== null;
  const tol = p.tolerancia ?? 3;
  return (
    <div className="mt-6">
      <Angulo graus={g} mostrarValor />
      <input
        type="range"
        min={0}
        max={180}
        value={g}
        disabled={fechado}
        onChange={(e) => setG(Number(e.target.value))}
        aria-label="Abertura do ângulo em graus"
        className="mt-3 w-full cursor-pointer accent-[var(--accent)]"
      />
      <p className="text-center text-sm text-muted">Arrasta a barra para abrir ou fechar o ângulo.</p>
      {resultado === false && <p className="mt-2 text-center text-muted">Era de <strong className="text-foreground">{p.graus}°</strong>.</p>}
      {!fechado && <BotaoVerificar pronto onClick={() => verificar(Math.abs(g - p.graus) <= tol)} />}
    </div>
  );
}

// ---------- Clicar no tabuleiro ----------

function ExTabuleiro({ p, resultado, verificar }: Props<De<"tabuleiro">>) {
  const [sel, setSel] = useState<string[]>([]);
  const fechado = resultado !== null;
  const certas = fechado ? p.certas.filter((c) => sel.includes(c)) : undefined;
  const erradas = fechado ? sel.filter((c) => !p.certas.includes(c)) : undefined;
  const faltam = fechado ? p.certas.filter((c) => !sel.includes(c)) : undefined;
  return (
    <div className="mt-6">
      <Tabuleiro
        fen={p.fen}
        marcar={faltam}
        selecionadas={fechado ? undefined : sel}
        certas={certas}
        erradas={erradas}
        onCasa={fechado ? undefined : (c) => setSel((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]))}
      />
      <p className="mt-2 text-center text-sm text-muted">
        {fechado ? (resultado ? "" : "Verde: certas · Vermelho: enganos · Amarelo: as que faltavam") : "Clica nas casas para as selecionar."}
      </p>
      {!fechado && (
        <BotaoVerificar
          pronto={sel.length > 0}
          onClick={() => verificar(sel.length === p.certas.length && p.certas.every((c) => sel.includes(c)))}
        />
      )}
    </div>
  );
}

// ---------- Ponto de entrada ----------

export default function Questao({ p, resultado, verificar }: Props<Pergunta>) {
  let corpo: React.ReactNode;
  switch (p.tipo) {
    case "numerica":
      corpo = <Escrita partes={[{ texto: "", resposta: p.resposta, unidade: p.unidade, tolerancia: p.tolerancia }]} resultado={resultado} verificar={verificar} />;
      break;
    case "problema":
      corpo = <Escrita partes={p.partes} resultado={resultado} verificar={verificar} />;
      break;
    case "texto":
      corpo = <Texto p={p} resultado={resultado} verificar={verificar} />;
      break;
    case "vf":
      corpo = <VerdadeiroFalso p={p} resultado={resultado} verificar={verificar} />;
      break;
    case "associar":
      corpo = <Associar p={p} resultado={resultado} verificar={verificar} />;
      break;
    case "ordenar":
      corpo = <Ordenar p={p} resultado={resultado} verificar={verificar} />;
      break;
    case "completar":
      corpo = <Completar p={p} resultado={resultado} verificar={verificar} />;
      break;
    case "pintar":
      corpo = <Pintar p={p} resultado={resultado} verificar={verificar} />;
      break;
    case "angulo":
      corpo = <ExAngulo p={p} resultado={resultado} verificar={verificar} />;
      break;
    case "tabuleiro":
      corpo = <ExTabuleiro p={p} resultado={resultado} verificar={verificar} />;
      break;
    default:
      corpo = <Escolha p={p} resultado={resultado} verificar={verificar} />;
  }
  return (
    <>
      <h2 className="display text-2xl md:text-3xl mt-6 normal-case leading-snug">{p.pergunta}</h2>
      {p.figura && (
        <div className="mt-5 rounded-2xl border border-line bg-surface-2 p-4">
          <Figura figura={p.figura} />
        </div>
      )}
      {corpo}
    </>
  );
}

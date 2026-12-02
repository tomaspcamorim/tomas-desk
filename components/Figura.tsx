import type { Figura as FiguraTipo } from "@/lib/data";

// Figuras desenhadas em SVG para acompanhar as perguntas dos testes.
// Usam as cores do tema, por isso funcionam no modo claro e escuro.

const TINTA = "var(--foreground)";
const DESTAQUE = "var(--accent)";
const SUAVE = "color-mix(in srgb, var(--accent) 22%, transparent)";

function Rotulo({ x, y, children, anchor = "middle" }: { x: number; y: number; children: React.ReactNode; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fill={TINTA} fontSize="14" fontWeight="600" style={{ fontFamily: "var(--font-body)" }}>
      {children}
    </text>
  );
}

function Letra({ x, y, letra }: { x: number; y: number; letra: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="12" fill={DESTAQUE} />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill="var(--on-accent)" style={{ fontFamily: "var(--font-body)" }}>
        {letra}
      </text>
    </g>
  );
}

// ---------- Tabuleiro de xadrez ----------

const PECAS: Record<string, string> = { k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟" };

export function lerFen(fen: string): Record<string, string> {
  const casas: Record<string, string> = {};
  const linhas = fen.split(" ")[0].split("/");
  linhas.forEach((linha, r) => {
    let c = 0;
    for (const ch of linha) {
      if (/\d/.test(ch)) c += Number(ch);
      else {
        casas["abcdefgh"[c] + (8 - r)] = ch;
        c++;
      }
    }
  });
  return casas;
}

export function Tabuleiro({
  fen,
  marcar = [],
  selecionadas,
  certas,
  erradas,
  onCasa,
}: {
  fen: string;
  marcar?: string[];
  selecionadas?: string[];
  certas?: string[];
  erradas?: string[];
  onCasa?: (casa: string) => void;
}) {
  const pecas = lerFen(fen);
  const t = 40;
  const quadrados = [];
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const casa = "abcdefgh"[c] + (8 - r);
      const escura = (r + c) % 2 === 1;
      let fill = escura ? "#8aa0c4" : "#e8eefb";
      if (marcar.includes(casa)) fill = "#f7d774";
      if (selecionadas?.includes(casa)) fill = "#7fb0ff";
      if (certas?.includes(casa)) fill = "#7bd9a0";
      if (erradas?.includes(casa)) fill = "#ff9a9a";
      const peca = pecas[casa];
      quadrados.push(
        <g key={casa} onClick={onCasa ? () => onCasa(casa) : undefined} style={onCasa ? { cursor: "pointer" } : undefined}>
          <rect x={20 + c * t} y={r * t} width={t} height={t} fill={fill} />
          {peca && (
            <text
              x={20 + c * t + t / 2}
              y={r * t + 31}
              textAnchor="middle"
              fontSize="32"
              fill={peca === peca.toUpperCase() ? "#ffffff" : "#1a1a1a"}
              stroke={peca === peca.toUpperCase() ? "#1a1a1a" : "#ffffff"}
              strokeWidth={peca === peca.toUpperCase() ? 1.2 : 0.4}
              style={{ pointerEvents: "none" }}
            >
              {PECAS[peca.toLowerCase()]}
            </text>
          )}
        </g>,
      );
    }
  }
  return (
    <svg viewBox="0 0 340 345" className="mx-auto w-full max-w-[340px]" role="img" aria-label="Tabuleiro de xadrez">
      {quadrados}
      {[...Array(8)].map((_, i) => (
        <g key={i}>
          <text x="10" y={i * t + 25} textAnchor="middle" fontSize="12" fill={TINTA}>{8 - i}</text>
          <text x={40 + i * t} y="338" textAnchor="middle" fontSize="12" fill={TINTA}>{"abcdefgh"[i]}</text>
        </g>
      ))}
    </svg>
  );
}

// ---------- Ângulo ----------

export function Angulo({ graus, mostrarValor = false }: { graus: number; mostrarValor?: boolean }) {
  const cx = 60, cy = 150, r = 150;
  const rad = (graus * Math.PI) / 180;
  const x2 = cx + r * Math.cos(rad), y2 = cy - r * Math.sin(rad);
  const ar = 38;
  const ax = cx + ar * Math.cos(rad), ay = cy - ar * Math.sin(rad);
  const grande = graus > 180 ? 1 : 0;
  return (
    <svg viewBox="0 0 230 170" className="mx-auto w-full max-w-[260px]" role="img" aria-label={mostrarValor ? `Ângulo de ${graus} graus` : "Ângulo"}>
      <path d={`M ${cx + ar} ${cy} A ${ar} ${ar} 0 ${grande} 0 ${ax} ${ay} L ${cx} ${cy} Z`} fill={SUAVE} />
      <line x1={cx} y1={cy} x2={cx + r} y2={cy} stroke={TINTA} strokeWidth="3" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={x2} y2={y2} stroke={DESTAQUE} strokeWidth="3" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="4" fill={TINTA} />
      {mostrarValor && <Rotulo x={cx + 60} y={cy - 8}>{graus}°</Rotulo>}
    </svg>
  );
}

// ---------- Figura principal ----------

export default function Figura({ figura }: { figura: FiguraTipo }) {
  switch (figura.tipo) {
    case "triangulo": {
      const u = figura.unidade ?? "cm";
      return (
        <svg viewBox="0 0 280 190" className="mx-auto w-full max-w-[320px]" role="img" aria-label={`Triângulo com ${figura.base} ${u} de base e ${figura.altura} ${u} de altura`}>
          <polygon points="30,150 250,150 190,30" fill={SUAVE} stroke={TINTA} strokeWidth="3" strokeLinejoin="round" />
          <line x1="190" y1="30" x2="190" y2="150" stroke={DESTAQUE} strokeWidth="2.5" strokeDasharray="6 5" />
          <path d="M 190 138 L 178 138 L 178 150" fill="none" stroke={DESTAQUE} strokeWidth="2" />
          <Rotulo x={140} y={175}>base = {figura.base} {u}</Rotulo>
          <Rotulo x={198} y={96} anchor="start">altura = {figura.altura} {u}</Rotulo>
        </svg>
      );
    }
    case "retangulo": {
      const u = figura.unidade ?? "cm";
      return (
        <svg viewBox="0 0 280 190" className="mx-auto w-full max-w-[320px]" role="img" aria-label={`Retângulo com ${figura.largura} ${u} de largura e ${figura.altura} ${u} de altura`}>
          <rect x="40" y="25" width="200" height="110" fill={SUAVE} stroke={TINTA} strokeWidth="3" rx="3" />
          <Rotulo x={140} y={165}>{figura.largura} {u}</Rotulo>
          <Rotulo x={250} y={85} anchor="start">{figura.altura} {u}</Rotulo>
        </svg>
      );
    }
    case "imagem":
      return (
        <div className="relative mx-auto w-full max-w-[560px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={figura.src} alt={figura.alt} className="block w-full rounded-2xl border border-line bg-white" loading="lazy" />
          {figura.marcas?.map((m) => (
            <span
              key={m.n}
              aria-hidden
              className="absolute grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-[#1b3a82] text-sm font-bold text-white shadow-md"
              style={{ left: `${m.x}%`, top: `${m.y}%` }}
            >
              {m.n}
            </span>
          ))}
        </div>
      );
    case "angulo":
      return <Angulo graus={figura.graus} />;
    case "barras": {
      const max = figura.max ?? Math.max(...figura.dados.map((d) => d.valor));
      const n = figura.dados.length;
      const larg = 280 / n;
      return (
        <svg viewBox="0 0 320 230" className="mx-auto w-full max-w-[420px]" role="img" aria-label={figura.titulo ?? "Gráfico de barras"}>
          {figura.titulo && <Rotulo x={170} y={16}>{figura.titulo}</Rotulo>}
          <line x1="35" y1="30" x2="35" y2="190" stroke={TINTA} strokeWidth="2" />
          <line x1="35" y1="190" x2="315" y2="190" stroke={TINTA} strokeWidth="2" />
          {[0, 0.5, 1].map((f) => (
            <g key={f}>
              <line x1="35" x2="315" y1={190 - f * 150} y2={190 - f * 150} stroke={TINTA} strokeOpacity="0.15" />
              <text x="30" y={194 - f * 150} textAnchor="end" fontSize="11" fill={TINTA}>{Math.round(max * f)}</text>
            </g>
          ))}
          {figura.dados.map((d, i) => {
            const h = (d.valor / max) * 150;
            return (
              <g key={d.nome}>
                <rect x={42 + i * larg + larg * 0.12} y={190 - h} width={larg * 0.62} height={h} rx="3" fill={DESTAQUE} />
                <text x={42 + i * larg + larg * 0.43} y="208" textAnchor="middle" fontSize="12" fill={TINTA}>{d.nome}</text>
              </g>
            );
          })}
        </svg>
      );
    }
    case "fracao":
      return <BarraFracao partes={figura.partes} pintadas={Array.from({ length: figura.pintadas }, (_, i) => i)} />;
    case "reta": {
      const { min, max, pontos } = figura;
      const passo = figura.passo ?? 1;
      const x = (v: number) => 30 + ((v - min) / (max - min)) * 320;
      const marcas = [];
      for (let v = min; v <= max + 1e-9; v += passo) marcas.push(v);
      return (
        <svg viewBox="0 0 380 100" className="mx-auto w-full max-w-[440px]" role="img" aria-label="Reta numérica">
          <line x1="20" y1="55" x2="360" y2="55" stroke={TINTA} strokeWidth="2.5" />
          {marcas.map((v) => (
            <g key={v}>
              <line x1={x(v)} x2={x(v)} y1="48" y2="62" stroke={TINTA} strokeWidth="2" />
              <text x={x(v)} y="82" textAnchor="middle" fontSize="12" fill={TINTA}>{String(v).replace("-", "−")}</text>
            </g>
          ))}
          {pontos.map((p) => (
            <g key={p.letra}>
              <circle cx={x(p.valor)} cy="55" r="6" fill={DESTAQUE} />
              <text x={x(p.valor)} y="36" textAnchor="middle" fontSize="15" fontWeight="700" fill={DESTAQUE}>{p.letra}</text>
            </g>
          ))}
        </svg>
      );
    }
    case "tabuleiro":
      return <Tabuleiro fen={figura.fen} marcar={figura.marcar} />;
    case "respiratorio":
      return <Respiratorio />;
    case "digestivo":
      return <Digestivo />;
  }
}

// ---------- Barra de frações (também usada no exercício de pintar) ----------

export function BarraFracao({
  partes,
  pintadas,
  onParte,
}: {
  partes: number;
  pintadas: number[];
  onParte?: (i: number) => void;
}) {
  const w = 320 / partes;
  return (
    <svg viewBox="0 0 340 70" className="mx-auto w-full max-w-[420px]" role="img" aria-label={`Barra dividida em ${partes} partes iguais`}>
      {Array.from({ length: partes }, (_, i) => (
        <rect
          key={i}
          x={10 + i * w}
          y="10"
          width={w}
          height="50"
          fill={pintadas.includes(i) ? DESTAQUE : "transparent"}
          fillOpacity={pintadas.includes(i) ? 0.75 : 1}
          stroke={TINTA}
          strokeWidth="2.5"
          onClick={onParte ? () => onParte(i) : undefined}
          style={onParte ? { cursor: "pointer" } : undefined}
        />
      ))}
    </svg>
  );
}

// ---------- Esquemas de Ciências ----------

function Respiratorio() {
  return (
    <svg viewBox="0 0 300 300" className="mx-auto w-full max-w-[340px]" role="img" aria-label="Esquema do sistema respiratório com letras de A a F">
      {/* pulmões */}
      <path d="M 135 105 C 90 100 50 130 45 200 C 42 240 70 255 100 250 C 125 245 135 225 135 190 Z" fill={SUAVE} stroke={TINTA} strokeWidth="2.5" />
      <path d="M 165 105 C 210 100 250 130 255 200 C 258 240 230 255 200 250 C 175 245 165 225 165 190 Z" fill={SUAVE} stroke={TINTA} strokeWidth="2.5" />
      {/* traqueia */}
      <rect x="143" y="52" width="14" height="78" rx="5" fill="none" stroke={TINTA} strokeWidth="2.5" />
      {[62, 74, 86, 98, 110, 122].map((y) => (
        <line key={y} x1="143" x2="157" y1={y} y2={y} stroke={TINTA} strokeWidth="1.5" />
      ))}
      {/* brônquios */}
      <path d="M 150 130 L 108 168" stroke={TINTA} strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M 150 130 L 192 168" stroke={TINTA} strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* bronquíolos e alvéolos */}
      <path d="M 108 168 L 85 195 M 108 168 L 112 205" stroke={TINTA} strokeWidth="3" strokeLinecap="round" fill="none" />
      {[[80, 205], [92, 212], [106, 217], [118, 212]].map(([x, y]) => (
        <circle key={`${x}`} cx={x} cy={y} r="7" fill="none" stroke={DESTAQUE} strokeWidth="2.5" />
      ))}
      {/* nariz / boca */}
      <ellipse cx="150" cy="28" rx="30" ry="16" fill="none" stroke={TINTA} strokeWidth="2.5" />
      <line x1="150" y1="44" x2="150" y2="52" stroke={TINTA} strokeWidth="2.5" />
      {/* diafragma */}
      <path d="M 25 270 Q 150 235 275 270" fill="none" stroke={DESTAQUE} strokeWidth="4" strokeLinecap="round" />
      <Letra x={150} y={28} letra="A" />
      <Letra x={176} y={82} letra="B" />
      <Letra x={176} y={150} letra="C" />
      <Letra x={55} y={165} letra="D" />
      <Letra x={90} y={238} letra="E" />
      <Letra x={150} y={288} letra="F" />
    </svg>
  );
}

function Digestivo() {
  return (
    <svg viewBox="0 0 300 340" className="mx-auto w-full max-w-[340px]" role="img" aria-label="Esquema do sistema digestivo humano com letras de A a F">
      {/* boca */}
      <ellipse cx="150" cy="24" rx="26" ry="13" fill={SUAVE} stroke={TINTA} strokeWidth="2.5" />
      {/* esófago */}
      <path d="M 150 37 L 150 105" stroke={TINTA} strokeWidth="9" strokeLinecap="round" fill="none" />
      {/* fígado */}
      <path d="M 60 110 C 90 90 140 100 150 120 C 145 150 100 165 70 150 C 55 140 52 120 60 110 Z" fill={SUAVE} stroke={TINTA} strokeWidth="2.5" />
      {/* estômago */}
      <path d="M 150 105 C 200 100 230 125 215 160 C 205 185 170 180 160 160 C 152 145 150 130 150 105 Z" fill={SUAVE} stroke={TINTA} strokeWidth="2.5" />
      {/* intestino grosso */}
      <path d="M 100 295 L 100 195 L 215 195 L 215 295" fill="none" stroke={DESTAQUE} strokeWidth="14" strokeLinejoin="round" strokeLinecap="round" opacity="0.7" />
      {/* intestino delgado */}
      <path d="M 165 185 Q 190 200 150 212 Q 115 222 160 234 Q 200 244 150 256 Q 115 266 160 278" fill="none" stroke={TINTA} strokeWidth="6" strokeLinecap="round" />
      <line x1="215" y1="295" x2="215" y2="325" stroke={TINTA} strokeWidth="6" strokeLinecap="round" />
      <Letra x={150} y={24} letra="A" />
      <Letra x={150} y={75} letra="B" />
      <Letra x={90} y={130} letra="C" />
      <Letra x={193} y={140} letra="D" />
      <Letra x={150} y={245} letra="E" />
      <Letra x={248} y={245} letra="F" />
    </svg>
  );
}

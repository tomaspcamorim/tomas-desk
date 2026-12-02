"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Clock3, Search } from "lucide-react";
import { diasSemana, googleApps } from "@/lib/data";
import Icone from "./Icone";

const meses = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];

export default function Cabecalho() {
  const [pesquisa, setPesquisa] = useState("");
  const [agora, setAgora] = useState<Date | null>(null);

  useEffect(() => {
    setAgora(new Date());
    const t = setInterval(() => setAgora(new Date()), 15000);
    return () => clearInterval(t);
  }, []);

  const h = agora?.getHours() ?? 12;
  const saudacao = h < 12 ? "Bom dia" : h < 20 ? "Boa tarde" : "Boa noite";
  const hh = agora ? String(agora.getHours()).padStart(2, "0") : "--";
  const mm = agora ? String(agora.getMinutes()).padStart(2, "0") : "--";
  const data = agora ? `${diasSemana[agora.getDay()]}, ${agora.getDate()} de ${meses[agora.getMonth()]}` : "";

  return (
    <header className="dashboard-header">
      <div className="hero-info">
        <h1 className="hero-name">Olá, <span>Tomás.</span></h1>
        <div className="hero-when">
          <p className="hero-date"><CalendarDays size={15} aria-hidden /> {data || saudacao}</p>
          <p className="hero-time"><Clock3 size={15} aria-hidden /> <time dateTime={agora ? `${hh}:${mm}` : undefined}>{hh}:{mm}</time></p>
        </div>
      </div>
      <form
        action="https://www.google.com/search"
        method="get"
        role="search"
        className="google-search"
        onSubmit={(event) => { if (!pesquisa.trim()) event.preventDefault(); }}
      >
        <svg className="google-logo" viewBox="0 0 48 48" width="28" height="28" aria-hidden>
          <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/>
          <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/>
          <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/>
          <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/>
        </svg>
        <input
          type="search"
          name="q"
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          placeholder="Pesquisar no Google…"
          aria-label="Pesquisar no Google"
          enterKeyHint="search"
          autoComplete="off"
        />
        <button type="submit" aria-label="Pesquisar"><Search size={22} aria-hidden /></button>
      </form>
      <nav className="workspace-row" aria-label="Google Workspace">
        {googleApps.map((a) => (
          <a key={a.nome} href={a.url} target="_blank" rel="noopener noreferrer" className="workspace-link" style={{ ["--c" as string]: a.cor }}>
            <span className="subject-icon"><Icone nome={a.icone} size={17} /></span>
            <span>{a.nome}</span>
          </a>
        ))}
      </nav>
    </header>
  );
}

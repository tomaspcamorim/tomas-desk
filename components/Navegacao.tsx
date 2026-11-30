"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Box, CalendarDays, GraduationCap, LayoutGrid, Moon, Sun, Zap } from "lucide-react";
import { useTema } from "./AstryxProvider";

const paginas = [
  { href: "/", titulo: "Início", icon: LayoutGrid },
  { href: "/calendario", titulo: "Calendário", icon: CalendarDays },
  { href: "/testes", titulo: "Testes", icon: GraduationCap },
  { href: "/3d", titulo: "3D", icon: Box },
];

export default function Navegacao() {
  const pathname = usePathname();
  const { modo, alternar } = useTema();

  return (
    <header className="navigation">
      <div className="navigation-inner">
        <Link href="/" className="brand">
          <span className="brand-mark">T<span>.</span></span>
          <span>Casa do Tomás</span>
        </Link>
        <nav aria-label="Navegação principal">
          {paginas.map(({ href, titulo, icon: Icon }) => {
            const ativo = href === "/" ? pathname === href : pathname.startsWith(href);
            return (
              <Link key={href} href={href} className="nav-link" aria-current={ativo ? (pathname === href ? "page" : "location") : undefined}>
                <Icon size={19} aria-hidden /> {titulo}
              </Link>
            );
          })}
          <Link href="/#atalhos" className="nav-link"><Zap size={19} aria-hidden /> Atalhos</Link>
        </nav>
        <span className="nav-school-year">6.º ano</span>
        <button type="button" className="theme-toggle" onClick={alternar} aria-label={modo === "dark" ? "Mudar para modo claro" : "Mudar para modo escuro"} title={modo === "dark" ? "Modo claro" : "Modo escuro"}>
          {modo === "dark" ? <Sun size={19} aria-hidden /> : <Moon size={19} aria-hidden />}
        </button>
      </div>
    </header>
  );
}

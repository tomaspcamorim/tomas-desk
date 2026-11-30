"use client";

import Link from "next/link";
import { LinkProvider } from "@astryxdesign/core/Link";
import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

type Modo = "light" | "dark";
const CHAVE = "tema";

const TemaContext = createContext<{ modo: Modo; alternar: () => void }>({ modo: "dark", alternar: () => {} });
export const useTema = () => useContext(TemaContext);

export default function AstryxProvider({ children }: { children: ReactNode }) {
  const [modo, setModo] = useState<Modo>("dark");

  // Na primeira visita usa a preferência do sistema; depois lembra a escolha.
  useEffect(() => {
    let guardado: string | null = null;
    try { guardado = localStorage.getItem(CHAVE); } catch {}
    if (guardado === "light" || guardado === "dark") setModo(guardado);
    else setModo(window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  }, []);

  const alternar = useCallback(() => {
    setModo((m) => {
      const novo = m === "dark" ? "light" : "dark";
      try { localStorage.setItem(CHAVE, novo); } catch {}
      return novo;
    });
  }, []);

  return (
    <TemaContext.Provider value={{ modo, alternar }}>
      <Theme theme={neutralTheme} mode={modo}>
        <LinkProvider component={Link}>{children}</LinkProvider>
      </Theme>
    </TemaContext.Provider>
  );
}

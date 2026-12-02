// Histórico de tentativas de cada teste, guardado no browser do Tomás.
export type Tentativa = { data: string; pontos: number; total: number };

const chave = (id: string) => `tentativas-${id}`;
const MAXIMO = 50;

export function lerTentativas(id: string): Tentativa[] {
  try {
    const bruto = localStorage.getItem(chave(id));
    const lista = bruto ? JSON.parse(bruto) : [];
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

// Guarda a tentativa e devolve a lista atualizada (a mais recente primeiro)
export function guardarTentativa(id: string, t: Tentativa): Tentativa[] {
  const lista = [t, ...lerTentativas(id)].slice(0, MAXIMO);
  try {
    localStorage.setItem(chave(id), JSON.stringify(lista));
  } catch {}
  return lista;
}

export function formatarData(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString("pt-PT", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

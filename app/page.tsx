import Cabecalho from "@/components/Cabecalho";
import ProximoJogo from "@/components/ProximoJogo";
import Horario from "@/components/Horario";
import Atalhos from "@/components/Atalhos";
import CartaoTestes from "@/components/CartaoTestes";
import { obterJogos } from "@/lib/calendario";

export default async function Home() {
  const jogos = await obterJogos();

  return (
    <main className="dashboard">
      <Cabecalho />
      <div className="dashboard-grid">
        <div className="dashboard-agenda"><Horario jogos={jogos} /></div>
        <div className="dashboard-match"><ProximoJogo jogos={jogos} /></div>
        <div className="dashboard-study"><CartaoTestes /></div>
        <div className="dashboard-shortcuts"><Atalhos /></div>
      </div>
    </main>
  );
}

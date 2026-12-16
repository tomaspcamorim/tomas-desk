# Casa do Tomás

> A página inicial do Tomás (11 anos): horário, treinos, jogos e testes para treinar para a escola.

## Sobre
- **Para quem:** o Tomás, 11 anos, **6.º ano em Portugal** (2.º ciclo). Todos os testes seguem o currículo português deste ano. Gosta de futebol, impressão 3D, xadrez e jogos de PC.
- **Língua:** português (PT)
- **Objetivo:** ser a página inicial do Chrome e um sítio de treino para a escola.

## Visual
- Tema Neutral do Astryx, com tipografia Figtree, azul como cor principal (navegação, hora, próximo jogo) e modo claro/escuro. O botão sol/lua na barra de cima troca de modo; na primeira visita segue o modo do computador e depois lembra a escolha.
- Os editores de impressão 3D usam a variante escura do tema Neutral, com a mesma tipografia e estilos de campos do painel.

## Páginas
- **Início** (`/`) – pesquisa do Google ao centro, saudação com a hora em destaque, horário da semana, próximos jogos, testes e atalhos.
- **Calendário** (`/calendario`) – o calendário do Google do Tomás, com vistas Semana / Lista / Mês. O endereço está em `lib/data.ts` (`calendarioGoogle`).
- **Centro de treino** (`/testes`) – lista todos os testes com filtro por disciplina, recordes e resumo (quantos já fez, quantos com nota máxima).
- **Testes** (`/testes/matematica`, `/revisao-mmc-fracoes`, `/portugues`, `/ciencias`, `/descobrimentos`, `/ingles`, `/xadrez`, `/sistema-respiratorio`, `/sistema-digestivo`, `/digestivo-animais`) – testes com vários tipos de exercício (ver abaixo), pontuação e recorde (guardado no browser).

## Onde mudar as coisas
Tudo está num só ficheiro: `lib/data.ts`
- **Horário semanal** (`horarioSemanal`) – treinos do LSC já estão certos (Seg e Qui 19:00–20:15 no Oscar Marques; Ter e Qua 19:00–20:00 em Perafita). O horário da escola (EBS Carolina Michaëlis) está completo, com sala e hora de cada aula.
- **Jogos** – vêm sozinhos do calendário do Google da equipa (Leixões Sub13 B). Basta adicionar ou alterar o jogo no calendário; a página atualiza em até 15 minutos. Ficheiro: `lib/calendario.ts`.
- **Atalhos** (`atalhos`) e **apps do Google Workspace** (`googleApps`: Gmail, Docs, Sheets, Slides, Meet)
- **Testes** (`testes`) – copiar um bloco para criar um teste novo.
Ou pede ao Claude: "adiciona um teste de ciências com estas perguntas".

## Tipos de exercício nos testes
Cada pergunta de um teste pode ser de um destes tipos (em `lib/data.ts`, campo `tipo`):
- **escolha** (normal): escolha múltipla.
- **numerica / problema**: resposta escrita (um número ou vários, com unidade).
- **texto**: escrever uma palavra ou fração.
- **vf**: várias frases de verdadeiro/falso.
- **associar**: ligar itens da esquerda aos da direita.
- **ordenar**: pôr por ordem (arrastar ou usar as setas).
- **completar**: frase com lacunas para escolher a palavra.
- **pintar**: pintar partes de uma barra (frações).
- **angulo**: abrir um ângulo com a barra deslizante.
- **tabuleiro**: clicar em casas do tabuleiro de xadrez.
Qualquer pergunta pode ter uma **figura** (`figura`): triângulo, retângulo, ângulo, gráfico de barras, barra de frações, reta numérica, tabuleiro de xadrez, esquema do sistema respiratório ou digestivo. As figuras são desenhadas pelo site em `components/Figura.tsx`, por isso não são precisas imagens.

## Chrome como página inicial
Chrome → Definições → "Ao iniciar" → "Abrir uma página específica" → adicionar o endereço do site. (Enquanto estiver só no computador, usa o endereço local; para funcionar sempre, publica o site.)

## Emblemas dos clubes
Coloca os ficheiros em `public/clubes/` (ver `LEIA-ME.txt` lá dentro para os nomes). Enquanto faltarem, aparece um círculo com as iniciais.

## Alterações recentes
- 2026-12-16: Editores 3D atualizados a partir da pasta "Parametric Models": porta-chaves de camisola novo (mais equipamentos, incluindo FC Porto, traduzido para português), árvore de nomes e árvore com mensagem renovadas, e novo editor "Bola com nome" (`public/modelos-3d/bauble/`). Ficaram de fora as letras licenciadas da Apple/Monotype (Impact, SignPainter, Snell Roundhand, Brush Script); a letra por defeito é a Bebas Neue.
- 2026-12-03: Novo editor "Árvore com mensagem" (enfeite de Natal com 2 linhas de texto) na página `/3d`, em `public/modelos-3d/christmas-message/`. Sem a letra Impact (licenciada); usa Bebas Neue por defeito.
- 2026-12-02: Três testes **obrigatórios** de Ciências feitos a partir dos apontamentos do Tomás (`apont-digestao-animais`, `apont-respiracao-tipos`, `apont-sistema-respiratorio`), com vários tipos de pergunta e 5 imagens em `public/testes/` (geradas com o Codex). Aparecem primeiro, com a etiqueta "Obrigatório". O Centro de treino passou a ter a secção "Tentativas e pontuações" (data, pontos e % de cada tentativa; fica guardado no browser). Para marcar outro teste como obrigatório, acrescenta `obrigatorio: true` em `lib/data.ts`.
- 2026-12-02: As apps do Google Workspace passaram para uma fila de botões por baixo da barra de pesquisa (deixaram de estar no cartão "Atalhos").
- 2026-12-02: Testes mais parecidos com os da escola: problemas com resposta escrita, figuras (triângulos, gráficos, reta numérica, esquemas do corpo, tabuleiro) e exercícios interativos (ligar, ordenar, completar, pintar frações, ajustar ângulos, clicar no tabuleiro).
- 2026-12-02: Novo teste de Matemática "m.m.c., m.d.c. e frações", baseado no teste do 6.º ano.
- 2026-12-02: Três testes novos de Ciências Naturais (sistema respiratório, sistema digestivo humano, digestão nos animais), feitos a partir das fichas do professor.
- 2026-11-30: Modo claro/escuro, cor principal azul, hora maior, pesquisa centrada e atalhos para o Google Workspace. Publicação passa a ser pelo Vercel (removido o GitHub Pages).
- Corrigida a exportação 3MF dos editores 3D para incluir a paleta e as atribuições de filamentos.
- 2026-11-27: Navegação no topo e painel em três colunas nos ecrãs largos.
- 2026-11-27: Aplicado o sistema de design Astryx ao painel, calendário, testes, biblioteca e editores 3D.
- 2026-11-27: Novo painel com horário em destaque, navegação partilhada e disposição adaptada a ecrãs pequenos.
- 2026-11-27: Horário real da escola (aulas, horas e salas, de segunda a sexta), lido da foto.
- 2026-11-27: Adicionados 10 emblemas em `public/clubes/`. Falta só o do Leça FC (`leca-fc.png`).
- 2026-11-27: Preparada a página para emblemas de clubes (com iniciais enquanto não houver ficheiros).
- 2026-11-27: Jogos, contagem decrescente, próximos jogos e resultados ligados ao calendário do Google (Leixões Sub13 B). Jogos aparecem também no horário do dia certo da semana.
- 2026-11-27: Horário real dos treinos do LSC (com hora de fim e local).
- 2026-11-27: Nova página `/calendario` com o calendário do Google; ligação "Calendário completo" no cartão do horário.
- 2026-11-27: Nova página `/testes` (centro de treino) com filtro por disciplina; ligada ao cartão "Treino para a escola".
- 2026-11-27: Novo teste de Inglês (gramática e vocabulário). Os testes ficam em 2 colunas no ecrã horizontal.
- 2026-11-27: Testes reescritos para o 6.º ano (Matemática, Português, Ciências Naturais, Descobrimentos, Xadrez); atalho "Escola Virtual".
- 2026-11-27: Otimizado para ecrã horizontal (computador/tablet): tudo cabe num só ecrã, sem scroll, em 3 colunas. Em vertical ou ecrãs pequenos, a página empilha como antes.
- 2026-11-27: Redesenho completo (cartões, ícones, contagem para o próximo jogo, recorde de cada teste na página inicial).
- 2026-11-27: Criada a página inicial, o horário, os atalhos e 3 testes de exemplo.

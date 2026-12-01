# Modelos Paramétricos

Abra o `index.html` no Chrome para ver todos os editores de modelos.

No editor de camisolas, escolha um equipamento em **Team kit** ou personalize o molde do Leixões em **Kit design**. Defina as cores dos três filamentos em **Team colours** e use **Save** para guardar o equipamento neste navegador. **Team batch** aplica o mesmo equipamento a uma lista de jogadores.

Cada editor tem a sua própria pasta:

```
Parametric Models/
├── index.html                  ← comece aqui
├── studio/                     ← interface e bibliotecas locais dos dois editores
├── jersey-keychain/
│   ├── jersey-keychain-maker.html   ← o editor (funciona offline, guarda o .3mf diretamente)
│   ├── exports/                     ← ponha aqui os .3mf gerados
│   └── reference/                   ← modelo original de referência
└── name-tree/
    ├── name-tree-maker.html         ← o editor (ficheiro gerado; inclui a letra Impact do macOS — não o partilhe)
    ├── src/template.html            ← edite este e depois corra: python3 name-tree/src/build.py
    ├── reference/                   ← modelo original de uma só cor
    └── exports/
```

Para acrescentar um editor novo: crie uma pasta para ele e acrescente uma entrada à lista `MAKERS` no fim do `index.html`.

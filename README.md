# Árvore Binária de Pesquisa: Caminhamentos

Implementação em TypeScript dos caminhamentos **Em-ordem** (Esquerda-Raiz-Direita)
e **Pós-ordem** (Esquerda-Direita-Raiz) em uma Árvore Binária de Pesquisa,
usando as classes `BinaryTreeNode` e `BinarySearchTree`.

## Requisitos

- Node.js 18 ou superior

## Como executar

```bash
npm install
npm start
```

Para o modo interativo, em que é possível inserir valores, visualizar a árvore
e acompanhar cada caminhamento passo a passo:

```bash
npm run interativo
```

## Estrutura

```
src/
├── IComparable.ts       # interface de comparação entre elementos
├── BinarySearchTree.ts  # BinaryTreeNode e BinarySearchTree
├── NumberElement.ts     # elemento numérico que implementa IComparable
├── main.ts              # aplicação de demonstração
└── interativo.ts        # menu interativo no terminal
```

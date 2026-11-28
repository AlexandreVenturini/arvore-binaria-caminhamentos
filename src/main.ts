import { BinarySearchTree } from "./BinarySearchTree";
import { NumberElement } from "./NumberElement";

function criarArvore(valores: number[]): BinarySearchTree<NumberElement> {
    const arvore = new BinarySearchTree<NumberElement>();
    for (const valor of valores) {
        arvore.insert(new NumberElement(valor));
    }
    return arvore;
}

function emOrdem(arvore: BinarySearchTree<NumberElement>): number[] {
    const resultado: number[] = [];
    arvore.inOrderTraverse(elemento => resultado.push(elemento.value));
    return resultado;
}

function posOrdem(arvore: BinarySearchTree<NumberElement>): number[] {
    const resultado: number[] = [];
    arvore.postOrderTraverse(elemento => resultado.push(elemento.value));
    return resultado;
}

function estaEmOrdemCrescente(valores: number[]): boolean {
    return valores.every((valor, i) => i == 0 || valores[i - 1] < valor);
}

function titulo(texto: string): void {
    console.log();
    console.log(`=== ${texto} ===`);
}

const valoresDaAtividade = [11, 7, 15, 5, 9, 13, 20, 3, 6, 8, 10, 12, 14, 18, 25];
const arvore = criarArvore(valoresDaAtividade);

titulo("Árvore da atividade");
console.log("Valores inseridos:", valoresDaAtividade.join(" "));
console.log("Raiz:", arvore.root?.toString());

titulo("Caminhamento Em-ordem (Esquerda-Raiz-Direita)");
const resultadoEmOrdem = emOrdem(arvore);
console.log("Resultado:", resultadoEmOrdem.join(" "));
console.log("Está em ordem crescente?", estaEmOrdemCrescente(resultadoEmOrdem) ? "sim" : "não");

titulo("Uso do Em-ordem: ordenar uma lista");
const listaDesordenada = [42, 17, 8, 99, 23, 4, 61, 15, 70, 1];
console.log("Lista original: ", listaDesordenada.join(" "));
console.log("Lista ordenada: ", emOrdem(criarArvore(listaDesordenada)).join(" "));

titulo("Caminhamento Pós-ordem (Esquerda-Direita-Raiz)");
const resultadoPosOrdem = posOrdem(arvore);
console.log("Resultado:", resultadoPosOrdem.join(" "));
console.log("Último visitado (raiz):", resultadoPosOrdem[resultadoPosOrdem.length - 1]);

titulo("Uso do Pós-ordem: liberar a árvore");
console.log("Cada nó só é removido depois dos seus filhos:");
arvore.postOrderTraverse(elemento => console.log(`  removendo ${elemento.value}`));

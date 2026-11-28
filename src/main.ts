import { BinarySearchTree } from "./BinarySearchTree";
import { NumberElement } from "./NumberElement";

const valores = [11, 7, 15, 5, 9, 13, 20, 3, 6, 8, 10, 12, 14, 18, 25];

const arvore = new BinarySearchTree<NumberElement>();
for (const v of valores) {
    arvore.insert(new NumberElement(v));
}

console.log("Raiz da árvore:", arvore.root?.toString());
console.log("Busca pelo 14:", arvore.search(new NumberElement(14))?.toString() ?? "não encontrado");
console.log("Busca pelo 99:", arvore.search(new NumberElement(99))?.toString() ?? "não encontrado");

const emOrdem: string[] = [];
arvore.inOrderTraverse(elemento => emOrdem.push(elemento.toString()));
console.log("Em-ordem:", emOrdem.join(" "));

const posOrdem: string[] = [];
arvore.postOrderTraverse(elemento => posOrdem.push(elemento.toString()));
console.log("Pós-ordem:", posOrdem.join(" "));

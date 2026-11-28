import * as readline from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { BinarySearchTree } from "./BinarySearchTree";
import { NumberElement } from "./NumberElement";

const VALORES_DA_ATIVIDADE = [11, 7, 15, 5, 9, 13, 20, 3, 6, 8, 10, 12, 14, 18, 25];
const PAUSA_MS = 600;

const rl = readline.createInterface({ input: stdin, output: stdout });
let arvore = new BinarySearchTree<NumberElement>();

function esperar(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function mostrarArvore(): void {
    console.log();
    console.log(arvore.toString());
    console.log();
}

function lerNumeros(texto: string): number[] {
    return texto
        .split(/[\s,;]+/)
        .filter(parte => parte.length > 0)
        .map(Number)
        .filter(numero => !Number.isNaN(numero));
}

async function inserir(valores: number[], comPausa: boolean): Promise<void> {
    for (const valor of valores) {
        if (arvore.insert(new NumberElement(valor))) {
            console.log(`Inserido ${valor}`);
            if (comPausa) {
                mostrarArvore();
                await esperar(PAUSA_MS);
            }
        }
    }
    if (!comPausa) {
        mostrarArvore();
    }
}

async function caminhar(nome: string, percorrer: (callback: (elemento: NumberElement) => void) => void): Promise<void> {
    const visitados: number[] = [];
    percorrer(elemento => visitados.push(elemento.value));
    if (visitados.length == 0) {
        console.log("A árvore está vazia.");
        return;
    }
    console.log();
    for (let i = 0; i < visitados.length; i++) {
        console.log(`Passo ${String(i + 1).padStart(2)}: visita ${String(visitados[i]).padStart(3)}   ${nome}: ${visitados.slice(0, i + 1).join(" ")}`);
        await esperar(PAUSA_MS);
    }
    console.log();
    console.log(`Resultado ${nome}: ${visitados.join(" ")}`);
}

function mostrarMenu(): void {
    console.log("==== Árvore Binária de Pesquisa ====");
    console.log("1) Inserir valores");
    console.log("2) Carregar árvore da atividade");
    console.log("3) Mostrar árvore");
    console.log("4) Caminhamento Em-ordem");
    console.log("5) Caminhamento Pós-ordem");
    console.log("6) Buscar valor");
    console.log("7) Limpar árvore");
    console.log("0) Sair");
}

async function executar(): Promise<void> {
    while (true) {
        mostrarMenu();
        const opcao = (await rl.question("Escolha uma opção: ")).trim();
        switch (opcao) {
            case "1": {
                const valores = lerNumeros(await rl.question("Digite os valores separados por espaço: "));
                await inserir(valores, true);
                break;
            }
            case "2":
                arvore = new BinarySearchTree<NumberElement>();
                await inserir(VALORES_DA_ATIVIDADE, false);
                break;
            case "3":
                mostrarArvore();
                break;
            case "4":
                await caminhar("Em-ordem", callback => arvore.inOrderTraverse(callback));
                break;
            case "5":
                await caminhar("Pós-ordem", callback => arvore.postOrderTraverse(callback));
                break;
            case "6": {
                const [valor] = lerNumeros(await rl.question("Valor a buscar: "));
                if (valor == undefined) {
                    console.log("Valor inválido.");
                } else {
                    const encontrado = arvore.search(new NumberElement(valor));
                    console.log(encontrado ? `${valor} está na árvore.` : `${valor} não está na árvore.`);
                }
                break;
            }
            case "7":
                arvore = new BinarySearchTree<NumberElement>();
                console.log("Árvore limpa.");
                break;
            case "0":
                rl.close();
                return;
            default:
                console.log("Opção inválida.");
        }
        console.log();
    }
}

executar();

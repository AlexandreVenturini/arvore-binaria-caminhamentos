import { IComparable } from "./IComparable";

/**
 * Elemento simples que guarda um número e implementa IComparable,
 * para podermos inseri-lo na BinarySearchTree.
 */
export class NumberElement implements IComparable {
    constructor(public readonly value: number) {}

    public equals(other: IComparable): boolean {
        return this.compareTo(other) == 0;
    }

    // Retorna < 0 se this < other, 0 se iguais, > 0 se this > other
    public compareTo(other: IComparable): number {
        return this.value - (other as NumberElement).value;
    }

    public toString(): string {
        return this.value.toString();
    }
}

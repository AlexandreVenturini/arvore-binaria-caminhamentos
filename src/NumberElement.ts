import { IComparable } from "./IComparable";

export class NumberElement implements IComparable {
    constructor(public readonly value: number) {}

    public equals(other: IComparable): boolean {
        return this.compareTo(other) == 0;
    }

    public compareTo(other: IComparable): number {
        return this.value - (other as NumberElement).value;
    }

    public toString(): string {
        return this.value.toString();
    }
}

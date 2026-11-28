import { IComparable } from "./IComparable";

class BinaryTreeNode<T extends IComparable> {
    public element: T;
    public left: BinaryTreeNode<T> | null;
    public right: BinaryTreeNode<T> | null;

    constructor(element: T, left: BinaryTreeNode<T> | null = null, right: BinaryTreeNode<T> | null = null) {
        this.element = element;
        this.left = left;
        this.right = right;
    }

    public isLeaf(): boolean {
        return this.left == null && this.right == null;
    }

    public height(): number {
        if (this.isLeaf()) {
            return 0;
        } else {
            let leftHeight = 0;
            let rightHeight = 0;
            if (this.left != null) {
                leftHeight = this.left.height();
            }
            if (this.right != null) {
                rightHeight = this.right.height();
            }
            
            return 1 + (leftHeight > rightHeight ? leftHeight : rightHeight);
        }
    }
}

export class BinarySearchTree<T extends IComparable> {
    private _root: BinaryTreeNode<T> | null;

    constructor(element?: T) {
        if (element == undefined) {
            this._root = null;
        } else {
            this._root = new BinaryTreeNode(element);
        }
    }

    public get root(): T | undefined{
        if(this._root == null) {
            return undefined;
        }
        return this._root.element;
    }

    public insert(newElement: T): boolean {
        if (this._root == null) {
            this._root = new BinaryTreeNode(newElement);
            return true;
        } else {
            return this.insertNode(this._root, newElement);
        }
    }

    private insertNode(node: BinaryTreeNode<T>, newElement: T): boolean {
        let comparation: number = node.element.compareTo(newElement);
        if (comparation > 0) {
            if (node.left == null) {
                node.left = new BinaryTreeNode(newElement);
            } else {
                return this.insertNode(node.left, newElement);
            }
        } else {
            if (comparation != 0) {
                if (node.right == null) {
                    node.right = new BinaryTreeNode(newElement);
                } else {
                    return this.insertNode(node.right, newElement);
                }
            } else {
                console.log("Elemento já existe na árvore.");
                return false;
            }
        }
        return true;
    }

    public search(searchedElement: T): T | null {
        return this.searchNode(this._root, searchedElement);
    }

    private searchNode(node: BinaryTreeNode<T> | null, searchedElement: T): T | null {
        if (node == null) {
            return null;
        } else{
            let comparation: number = node.element.compareTo(searchedElement);
            if (comparation == 0) {
                return node.element;
            } else if (comparation > 0) {
                return this.searchNode(node.left, searchedElement);
            } else {
                return this.searchNode(node.right, searchedElement);
            }
        }
    }

    public inOrderTraverse(callback: (element: T) => void): void {
        this.inOrderTraverseNode(this._root, callback);
    }

    private inOrderTraverseNode(node: BinaryTreeNode<T> | null, callback: (element: T) => void): void {
        if (node != null) {
            this.inOrderTraverseNode(node.left, callback);
            callback(node.element);
            this.inOrderTraverseNode(node.right, callback);
        }
    }

    public postOrderTraverse(callback: (element: T) => void): void {
        this.postOrderTraverseNode(this._root, callback);
    }

    private postOrderTraverseNode(node: BinaryTreeNode<T> | null, callback: (element: T) => void): void {
        if (node != null) {
            this.postOrderTraverseNode(node.left, callback);
            this.postOrderTraverseNode(node.right, callback);
            callback(node.element);
        }
    }

    public toString(): string {
        if (this._root == null) {
            return "(árvore vazia)";
        }
        const lines: string[] = [this._root.element.toString()];
        this.drawChildren(this._root, "", lines);
        return lines.join("\n");
    }

    private drawChildren(node: BinaryTreeNode<T>, prefix: string, lines: string[]): void {
        const children: { side: string; node: BinaryTreeNode<T> }[] = [];
        if (node.left != null) {
            children.push({ side: "E", node: node.left });
        }
        if (node.right != null) {
            children.push({ side: "D", node: node.right });
        }
        children.forEach((child, i) => {
            const isLast = i == children.length - 1;
            lines.push(`${prefix}${isLast ? "└─" : "├─"} ${child.side}: ${child.node.element.toString()}`);
            this.drawChildren(child.node, prefix + (isLast ? "   " : "│  "), lines);
        });
    }
}

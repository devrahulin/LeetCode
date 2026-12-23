function preorder(root: _Node | null): number[] {
    if (!root) return [];
    const res: number[] = [];
    const stack: _Node[] = [root];
    while (stack.length > 0) {
        const node = stack.pop()!;
        res.push(node.val);
        for (let i = node.children.length - 1; i >= 0; i--) {
            stack.push(node.children[i]);
        }
    }
    return res;
}

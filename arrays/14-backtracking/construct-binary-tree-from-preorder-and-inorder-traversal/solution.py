class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val, self.left, self.right = val, left, right

def build_tree(preorder: list[int], inorder: list[int]):
    index = {v: i for i, v in enumerate(inorder)}
    values = iter(preorder)

    def build(low, high):
        if low > high:
            return None
        root = TreeNode(next(values))
        mid = index[root.val]
        root.left = build(low, mid - 1)
        root.right = build(mid + 1, high)
        return root

    return build(0, len(inorder) - 1)

class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val, self.left, self.right = val, left, right

def build_tree(inorder: list[int], postorder: list[int]):
    index = {v: i for i, v in enumerate(inorder)}
    values = reversed(postorder)

    def build(low, high):
        if low > high:
            return None
        root = TreeNode(next(values))
        mid = index[root.val]
        root.right = build(mid + 1, high)
        root.left = build(low, mid - 1)
        return root

    return build(0, len(inorder) - 1)

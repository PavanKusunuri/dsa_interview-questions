class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val, self.left, self.right = val, left, right

def bst_from_preorder(preorder: list[int]):
    root = TreeNode(preorder[0])
    stack = [root]
    for value in preorder[1:]:
        node, parent = TreeNode(value), None
        while stack and stack[-1].val < value:
            parent = stack.pop()
        if parent:
            parent.right = node
        else:
            stack[-1].left = node
        stack.append(node)
    return root

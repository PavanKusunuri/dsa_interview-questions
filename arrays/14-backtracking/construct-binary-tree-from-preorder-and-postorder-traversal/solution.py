class TreeNode:
    def __init__(self, val: int = 0, left: "TreeNode | None" = None, right: "TreeNode | None" = None):
        self.val, self.left, self.right = val, left, right

def construct_from_pre_post(preorder: list[int], postorder: list[int]):
    root = TreeNode(preorder[0])
    stack, done = [root], 0
    for value in preorder[1:]:
        while stack[-1].val == postorder[done]:
            stack.pop()
            done += 1
        node = TreeNode(value)
        if stack[-1].left:
            stack[-1].right = node
        else:
            stack[-1].left = node
        stack.append(node)
    return root

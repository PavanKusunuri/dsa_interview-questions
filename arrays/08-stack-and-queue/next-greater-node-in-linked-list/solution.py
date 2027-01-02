def next_larger_nodes(head) -> list[int]:
    # LeetCode passes a linked list; the tests here pass its values
    if not isinstance(head, list):
        values, node = [], head
        while node:
            values.append(node.val)
            node = node.next
        head = values
    result, stack = [0] * len(head), []
    for i, x in enumerate(head):
        while stack and head[stack[-1]] < x:
            result[stack.pop()] = x
        stack.append(i)
    return result

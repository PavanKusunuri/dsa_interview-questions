def num_components(head, nums: list[int]) -> int:
    # LeetCode passes a linked list; the tests here pass its values
    if not isinstance(head, list):
        values, node = [], head
        while node:
            values.append(node.val)
            node = node.next
        head = values
    chosen = set(nums)
    return sum(a in chosen and b not in chosen for a, b in zip(head, head[1:] + [None]))

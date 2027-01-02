def modified_list(nums: list[int], head):
    # `head` is a list node on LeetCode; the tests pass a plain list.
    banned = set(nums)
    if isinstance(head, list):
        return [x for x in head if x not in banned]
    node, previous = head, None
    while node:
        if node.val not in banned:
            previous = node
        elif previous:
            previous.next = node.next
        else:
            head = node.next
        node = node.next
    return head

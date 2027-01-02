def to_array(head):
    # the tests pass the values as a plain list
    if isinstance(head, list):
        return head[:]
    result = []
    while head:
        result.append(head.val)
        head = head.next
    return result

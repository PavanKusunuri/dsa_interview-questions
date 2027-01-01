def tree2str_from_list(values: list) -> str:
    children: dict[int, list] = {}
    queue, i = [0] if values else [], 1
    for node in queue:
        children[node] = [None, None]
        for side in (0, 1):
            if i < len(values) and values[i] is not None:
                children[node][side] = i
                queue.append(i)
            i += 1

    def write(node: int) -> str:
        left, right = children[node]
        text = str(values[node])
        if left is not None or right is not None:
            text += f"({write(left) if left is not None else ''})"
        if right is not None:
            text += f"({write(right)})"
        return text

    return write(0) if values else ""

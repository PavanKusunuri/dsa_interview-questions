def get_directions(values: list, start_value: int, dest_value: int) -> str:
    path = {0: ""}
    queue, i = [0], 1
    for node in queue:
        for move in "LR":
            if i < len(values) and values[i] is not None:
                path[i] = path[node] + move
                queue.append(i)
            i += 1
    a = path[values.index(start_value)]
    b = path[values.index(dest_value)]
    common = 0
    while common < min(len(a), len(b)) and a[common] == b[common]:
        common += 1
    return "U" * (len(a) - common) + b[common:]

def binary_tree_paths(values: list) -> list[str]:
    result: list[str] = []
    if not values:
        return result
    queue, i = [(0, str(values[0]))], 1
    for _, path in queue:
        leaf = True
        for _side in range(2):
            if i < len(values) and values[i] is not None:
                queue.append((i, f"{path}->{values[i]}"))
                leaf = False
            i += 1
        if leaf:
            result.append(path)
    return result

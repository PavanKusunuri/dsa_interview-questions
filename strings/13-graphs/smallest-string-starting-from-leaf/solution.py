def smallest_from_leaf(values: list) -> str:
    letter = lambda v: chr(ord("a") + v)
    queue, i, best = [(0, letter(values[0]))], 1, None
    for _, text in queue:
        leaf = True
        for _side in range(2):
            if i < len(values) and values[i] is not None:
                queue.append((i, letter(values[i]) + text))
                leaf = False
            i += 1
        if leaf and (best is None or text < best):
            best = text
    return best

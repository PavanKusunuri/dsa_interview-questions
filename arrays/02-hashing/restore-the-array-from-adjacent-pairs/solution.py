from collections import defaultdict

def restore_array(adjacent_pairs: list[list[int]]) -> list[int]:
    near = defaultdict(list)
    for a, b in adjacent_pairs:
        near[a].append(b)
        near[b].append(a)
    result = [next(v for v in near if len(near[v]) == 1)]
    previous = None
    while len(result) < len(near):
        current = result[-1]
        result.append(next(v for v in near[current] if v != previous))
        previous = current
    return result

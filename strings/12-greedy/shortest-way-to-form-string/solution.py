def shortest_way(source: str, target: str) -> int:
    passes = i = 0
    while i < len(target):
        start = i
        for c in source:
            if i < len(target) and c == target[i]:
                i += 1
        if i == start:
            return -1
        passes += 1
    return passes

from math import inf

def number_of_pairs(points: list[list[int]]) -> int:
    ordered = sorted(points, key=lambda p: (p[0], -p[1]))
    total = 0
    for i in range(len(ordered)):
        top, best = ordered[i][1], -inf
        for j in range(i + 1, len(ordered)):
            y = ordered[j][1]
            if best < y <= top:
                total += 1
                best = y
                if y == top:
                    break
    return total

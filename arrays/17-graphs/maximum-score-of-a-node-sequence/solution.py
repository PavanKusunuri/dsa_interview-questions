from heapq import nlargest

def maximum_score(scores: list[int], edges: list[list[int]]) -> int:
    near = [[] for _ in scores]
    for a, b in edges:
        near[a].append((scores[b], b))
        near[b].append((scores[a], a))
    near = [nlargest(3, items) for items in near]
    best = -1
    for a, b in edges:
        for first, c in near[a]:
            for last, d in near[b]:
                if c != b and d != a and c != d:
                    best = max(best, scores[a] + scores[b] + first + last)
    return best

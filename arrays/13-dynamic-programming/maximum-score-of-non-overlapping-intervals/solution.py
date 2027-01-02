from bisect import bisect_left

def maximum_weight(intervals: list[list[int]]) -> list[int]:
    order = sorted((r, l, w, i) for i, (l, r, w) in enumerate(intervals))
    ends = [r for r, _, _, _ in order]
    table = [(0, [])] * (len(order) + 1)
    for _ in range(4):
        grown = [(0, [])]
        for at, (_, left, weight, index) in enumerate(order):
            score, chosen = table[bisect_left(ends, left, 0, at)]
            take = (score - weight, sorted(chosen + [index]))
            grown.append(min(grown[-1], take, table[at + 1]))
        table = grown
    return table[-1][1]

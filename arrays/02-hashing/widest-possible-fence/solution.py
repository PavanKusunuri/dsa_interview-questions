from collections import Counter, defaultdict

def maximum_width(planks: list[int]) -> int:
    count = Counter(planks)
    values = sorted(count)
    pairs = defaultdict(int)
    for i, a in enumerate(values):
        pairs[2 * a] += count[a] // 2
        for b in values[i + 1:]:
            pairs[a + b] += min(count[a], count[b])
    return max(count.get(h, 0) + pairs.get(h, 0) for h in count.keys() | pairs.keys())

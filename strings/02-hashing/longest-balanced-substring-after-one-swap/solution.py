from bisect import bisect_left

def longest_balanced_with_swap(s: str) -> int:
    ones = s.count("1")
    zeros = len(s) - ones
    positions: dict[int, list[int]] = {0: [0]}
    balance = best = 0
    for j, c in enumerate(s, 1):
        balance += 1 if c == "1" else -1
        if balance in positions:
            best = max(best, j - positions[balance][0])
        for difference, spare in ((2, zeros), (-2, ones)):
            earlier = positions.get(balance - difference)
            if earlier:
                k = bisect_left(earlier, j - 2 * spare)
                if k < len(earlier):
                    best = max(best, j - earlier[k])
        positions.setdefault(balance, []).append(j)
    return best

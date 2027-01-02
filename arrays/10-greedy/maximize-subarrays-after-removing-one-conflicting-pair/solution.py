def max_subarrays(n: int, conflictingPairs: list[list[int]]) -> int:
    starts = [[] for _ in range(n + 1)]
    for a, b in conflictingPairs:
        starts[max(a, b)].append(min(a, b))
    first = second = 0
    total = 0
    gain = [0] * (n + 1)
    for right in range(1, n + 1):
        for left in starts[right]:
            if left > first:
                first, second = left, first
            elif left > second:
                second = left
        total += right - first
        if first:
            gain[first] += first - second
    return total + max(gain)

from bisect import bisect_right

def count_k_constraint_substrings(s: str, k: int, queries: list[list[int]]) -> list[int]:
    count = [0, 0]
    left, start, prefix = 0, [], [0]
    for right, c in enumerate(s):
        count[int(c)] += 1
        while min(count) > k:
            count[int(s[left])] -= 1
            left += 1
        start.append(left)
        prefix.append(prefix[-1] + right - left + 1)
    result = []
    for l, r in queries:
        split = bisect_right(start, l, l, r + 1)
        short = split - l
        result.append(short * (short + 1) // 2 + prefix[r + 1] - prefix[split])
    return result

from bisect import bisect_left

def maximize_xor(nums: list[int], queries: list[list[int]]) -> list[int]:
    s = sorted(nums)
    result = []
    for x, limit in queries:
        if s[0] > limit:
            result.append(-1)
            continue
        chosen = 0
        for bit in range(29, -1, -1):
            want = chosen | ((~x >> bit & 1) << bit)
            i = bisect_left(s, want)
            if i < len(s) and s[i] < want + (1 << bit) and s[i] <= limit:
                chosen = want
            else:
                chosen = want ^ (1 << bit)
        result.append(chosen ^ x)
    return result

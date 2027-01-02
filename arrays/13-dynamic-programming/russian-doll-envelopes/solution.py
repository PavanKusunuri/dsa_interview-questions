from bisect import bisect_left

def max_envelopes(envelopes: list[list[int]]) -> int:
    tails = []
    for _, h in sorted(envelopes, key=lambda e: (e[0], -e[1])):
        i = bisect_left(tails, h)
        tails[i:i + 1] = [h]
    return len(tails)

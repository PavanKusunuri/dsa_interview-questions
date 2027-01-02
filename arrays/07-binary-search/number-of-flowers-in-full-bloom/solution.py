from bisect import bisect_left, bisect_right

def full_bloom_flowers(flowers: list[list[int]], people: list[int]) -> list[int]:
    starts = sorted(s for s, _ in flowers)
    ends = sorted(e for _, e in flowers)
    return [bisect_right(starts, t) - bisect_left(ends, t) for t in people]

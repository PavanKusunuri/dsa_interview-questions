from bisect import bisect_right

def min_connected_groups(intervals, k):
    merged = []
    for start, end in sorted(intervals):
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    starts = [s for s, _ in merged]
    saved = max(bisect_right(starts, end + k) - 1 - i for i, (_, end) in enumerate(merged))
    return len(merged) - max(saved, 0)

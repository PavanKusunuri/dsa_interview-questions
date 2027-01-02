from bisect import bisect_left

def find_right_interval(intervals: list[list[int]]) -> list[int]:
    starts = sorted((s, i) for i, (s, _) in enumerate(intervals))
    result = []
    for _, end in intervals:
        at = bisect_left(starts, (end,))
        result.append(starts[at][1] if at < len(starts) else -1)
    return result

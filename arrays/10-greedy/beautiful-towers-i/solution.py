def maximum_sum_of_heights(heights: list[int]) -> int:
    best = 0
    for peak in range(len(heights)):
        total = heights[peak]
        for side in (range(peak - 1, -1, -1), range(peak + 1, len(heights))):
            low = heights[peak]
            for i in side:
                low = min(low, heights[i])
                total += low
        best = max(best, total)
    return best

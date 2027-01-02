def longest_alternating_subarray(nums: list[int], threshold: int) -> int:
    best = length = previous = 0
    for x in nums:
        if x > threshold:
            length = 0
        elif length and x % 2 != previous % 2:
            length += 1
        else:
            length = 1 - x % 2
        previous = x
        best = max(best, length)
    return best

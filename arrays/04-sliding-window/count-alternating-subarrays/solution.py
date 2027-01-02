def count_alternating_subarrays(nums: list[int]) -> int:
    total = run = 0
    previous = None
    for x in nums:
        run = run + 1 if x != previous else 1
        previous = x
        total += run
    return total

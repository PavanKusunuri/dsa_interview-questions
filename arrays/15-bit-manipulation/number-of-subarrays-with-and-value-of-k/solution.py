def count_subarrays(nums: list[int], k: int) -> int:
    ending = {}
    total = 0
    for x in nums:
        grown = {x: 1}
        for value, times in ending.items():
            grown[value & x] = grown.get(value & x, 0) + times
        ending = grown
        total += ending.get(k, 0)
    return total

def total_hamming_distance(nums: list[int]) -> int:
    total = 0
    for bit in range(30):
        ones = sum(x >> bit & 1 for x in nums)
        total += ones * (len(nums) - ones)
    return total

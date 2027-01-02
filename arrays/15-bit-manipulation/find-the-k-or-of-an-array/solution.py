def find_k_or(nums: list[int], k: int) -> int:
    return sum(1 << bit for bit in range(31) if sum(x >> bit & 1 for x in nums) >= k)

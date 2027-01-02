def minimum_cost(nums: list[int], k: int) -> int:
    refills = (sum(nums) - 1) // k
    return refills * (refills + 1) // 2 % (10**9 + 7)

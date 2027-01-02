def subarrays_div_by_k(nums: list[int], k: int) -> int:
    seen = [1] + [0] * (k - 1)
    total = count = 0
    for x in nums:
        total = (total + x) % k
        count += seen[total]
        seen[total] += 1
    return count

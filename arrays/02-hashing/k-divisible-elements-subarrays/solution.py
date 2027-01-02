def count_distinct(nums: list[int], k: int, p: int) -> int:
    seen = set()
    for i in range(len(nums)):
        divisible = 0
        for j in range(i, len(nums)):
            divisible += nums[j] % p == 0
            if divisible > k:
                break
            seen.add(tuple(nums[i:j + 1]))
    return len(seen)

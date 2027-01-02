def sum_imbalance_numbers(nums: list[int]) -> int:
    total = 0
    for i in range(len(nums)):
        seen, blocks = set(), 0
        for x in nums[i:]:
            if x not in seen:
                blocks += 1 - (x - 1 in seen) - (x + 1 in seen)
                seen.add(x)
            total += blocks - 1
    return total

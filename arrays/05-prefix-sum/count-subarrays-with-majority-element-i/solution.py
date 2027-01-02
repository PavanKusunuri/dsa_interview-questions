def count_majority_subarrays(nums: list[int], target: int) -> int:
    total = 0
    for i in range(len(nums)):
        balance = 0
        for x in nums[i:]:
            balance += 1 if x == target else -1
            total += balance > 0
    return total

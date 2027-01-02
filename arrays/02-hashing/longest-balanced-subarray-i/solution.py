def longest_balanced(nums: list[int]) -> int:
    best = 0
    for i in range(len(nums)):
        seen = set()
        balance = 0
        for j in range(i, len(nums)):
            x = nums[j]
            if x not in seen:
                seen.add(x)
                balance += 1 if x % 2 else -1
            if not balance and j - i + 1 > best:
                best = j - i + 1
    return best

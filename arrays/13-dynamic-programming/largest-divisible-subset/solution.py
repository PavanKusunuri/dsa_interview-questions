def largest_divisible_subset(nums: list[int]) -> list[int]:
    nums = sorted(nums)
    chains = []
    for x in nums:
        longest = max((c for c in chains if x % c[-1] == 0), key=len, default=[])
        chains.append(longest + [x])
    return max(chains, key=len)

def longest_arith_seq_length(nums: list[int]) -> int:
    ending = []
    best = 1
    for i, x in enumerate(nums):
        chains = {}
        for j in range(i):
            d = x - nums[j]
            chains[d] = ending[j].get(d, 1) + 1
        ending.append(chains)
        best = max(best, max(chains.values(), default=1))
    return best

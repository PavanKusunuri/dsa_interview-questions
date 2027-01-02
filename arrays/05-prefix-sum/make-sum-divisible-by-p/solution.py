def min_subarray(nums: list[int], p: int) -> int:
    need = sum(nums) % p
    last = {0: -1}
    prefix, best = 0, len(nums)
    for i, x in enumerate(nums):
        prefix = (prefix + x) % p
        last[prefix] = i
        if (prefix - need) % p in last:
            best = min(best, i - last[(prefix - need) % p])
    return best if best < len(nums) else -1

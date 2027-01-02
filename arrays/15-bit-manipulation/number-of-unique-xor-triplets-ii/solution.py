def unique_xor_triplets(nums: list[int]) -> int:
    values = set(nums)
    pairs = {a ^ b for a in values for b in values}
    return len({p ^ c for p in pairs for c in values})

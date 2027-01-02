def sum_indices_with_k_set_bits(nums: list[int], k: int) -> int:
    return sum(x for i, x in enumerate(nums) if bin(i).count("1") == k)

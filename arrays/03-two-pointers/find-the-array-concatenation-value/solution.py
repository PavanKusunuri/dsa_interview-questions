def find_the_array_conc_val(nums: list[int]) -> int:
    total = 0
    i, j = 0, len(nums) - 1
    while i < j:
        total += int(f"{nums[i]}{nums[j]}")
        i, j = i + 1, j - 1
    return total + (nums[i] if i == j else 0)

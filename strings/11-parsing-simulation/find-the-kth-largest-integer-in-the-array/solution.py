def kth_largest_number(nums: list[str], k: int) -> str:
    return sorted(nums, key=lambda x: (len(x), x), reverse=True)[k - 1]

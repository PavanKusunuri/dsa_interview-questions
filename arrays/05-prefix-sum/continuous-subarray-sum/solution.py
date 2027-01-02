def check_subarray_sum(nums: list[int], k: int) -> bool:
    first = {0: -1}
    total = 0
    for i, x in enumerate(nums):
        total = (total + x) % k
        if i - first.setdefault(total, i) >= 2:
            return True
    return False

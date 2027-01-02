from math import prod

def check_equal_partitions(nums: list[int], target: int) -> bool:
    if prod(nums) != target * target:
        return False
    products = {1}
    for x in nums:
        products |= {p * x for p in products if target % (p * x) == 0}
    return target in products

def even_product(nums):
    total = last = 0
    for i, x in enumerate(nums, 1):
        if x % 2 == 0:
            last = i
        total += last
    return total

def count_the_num_of_k_free_subsets(nums, k):
    total = 1
    present = set(nums)
    for x in nums:
        if x - k in present:
            continue
        without, taken = 1, 0
        while x in present:
            without, taken = without + taken, without
            x += k
        total *= without + taken
    return total

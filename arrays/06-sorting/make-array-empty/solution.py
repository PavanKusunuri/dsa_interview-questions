def count_operations_to_empty_array(nums: list[int]) -> int:
    n = len(nums)
    order = sorted(range(n), key=nums.__getitem__)
    total = n
    for done in range(1, n):
        if order[done] < order[done - 1]:
            total += n - done
    return total

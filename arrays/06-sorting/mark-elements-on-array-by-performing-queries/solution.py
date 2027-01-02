def unmarked_sum_array(nums: list[int], queries: list[list[int]]) -> list[int]:
    order = sorted(range(len(nums)), key=nums.__getitem__)
    marked = [False] * len(nums)
    total = sum(nums)
    at = 0
    result = []
    for index, k in queries:
        if not marked[index]:
            marked[index] = True
            total -= nums[index]
        while k and at < len(order):
            i = order[at]
            at += 1
            if not marked[i]:
                marked[i] = True
                total -= nums[i]
                k -= 1
        result.append(total)
    return result

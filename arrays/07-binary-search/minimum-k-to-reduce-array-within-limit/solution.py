def minimum_k(nums: list[int]) -> int:
    low, high = 1, 10**5
    while low < high:
        k = (low + high) // 2
        if sum((x + k - 1) // k for x in nums) <= k * k:
            high = k
        else:
            low = k + 1
    return low

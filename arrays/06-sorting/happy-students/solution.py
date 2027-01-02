def count_ways(nums: list[int]) -> int:
    s = sorted(nums)
    n = len(s)
    return sum((size == 0 or s[size - 1] < size) and (size == n or s[size] > size) for size in range(n + 1))

def split_array_same_average(nums: list[int]) -> bool:
    n, total = len(nums), sum(nums)
    sizes = [s for s in range(1, n // 2 + 1) if total * s % n == 0]
    if not sizes:
        return False
    reach = [1] + [0] * (n // 2)  # reach[s] has bit t set if some s numbers sum to t
    for x in nums:
        for s in range(n // 2, 0, -1):
            reach[s] |= reach[s - 1] << x
    return any(reach[s] >> (total * s // n) & 1 for s in sizes)

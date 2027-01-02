def min_operations(nums: list[int], k: int) -> int:
    def costs(values):
        return [sum(min((v - x) % k, (x - v) % k) for v in values) for x in range(k)]

    even, odd = costs(nums[::2]), costs(nums[1::2])
    return min(even[x] + odd[y] for x in range(k) for y in range(k) if x != y)

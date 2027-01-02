from collections import defaultdict

def find_diagonal_order(nums: list[list[int]]) -> list[int]:
    buckets = defaultdict(list)
    for r in range(len(nums) - 1, -1, -1):
        for c, v in enumerate(nums[r]):
            buckets[r + c].append(v)
    return [v for d in sorted(buckets) for v in buckets[d]]

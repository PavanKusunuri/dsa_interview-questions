def min_removals(nums: list[int], target: int) -> int:
    most = {0: 0}
    for x in nums:
        for value, size in list(most.items()):
            if size + 1 > most.get(value ^ x, -1):
                most[value ^ x] = size + 1
    return len(nums) - most[target] if target in most else -1

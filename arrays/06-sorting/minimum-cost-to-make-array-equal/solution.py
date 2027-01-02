def min_cost(nums: list[int], cost: list[int]) -> int:
    pairs = sorted(zip(nums, cost))
    half = sum(cost) / 2
    running = 0
    for target, c in pairs:
        running += c
        if running >= half:
            break
    return sum(abs(x - target) * c for x, c in pairs)

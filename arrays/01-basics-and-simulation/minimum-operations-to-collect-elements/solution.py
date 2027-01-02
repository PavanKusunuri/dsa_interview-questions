def min_operations(nums: list[int], k: int) -> int:
    missing = set(range(1, k + 1))
    for taken, x in enumerate(reversed(nums), 1):
        missing.discard(x)
        if not missing:
            return taken

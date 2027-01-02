def max_jump(stones: list[int]) -> int:
    return max([stones[1] - stones[0]] + [b - a for a, b in zip(stones, stones[2:])])

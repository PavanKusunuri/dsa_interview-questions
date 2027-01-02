def can_reach(start: list[int], target: list[int]) -> bool:
    return sum(start) % 2 == sum(target) % 2

def min_elements(nums: list[int], limit: int, goal: int) -> int:
    return (abs(goal - sum(nums)) + limit - 1) // limit

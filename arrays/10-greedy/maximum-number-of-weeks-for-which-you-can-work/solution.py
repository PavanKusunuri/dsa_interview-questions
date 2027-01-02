def number_of_weeks(milestones: list[int]) -> int:
    total, top = sum(milestones), max(milestones)
    return min(total, 2 * (total - top) + 1)

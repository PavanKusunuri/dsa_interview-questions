def number_of_employees_who_met_target(hours: list[int], target: int) -> int:
    return sum(h >= target for h in hours)

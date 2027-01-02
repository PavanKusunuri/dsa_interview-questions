def get_importance(employees: list[str], id: int) -> int:
    by_id = {e[0]: e for e in employees}
    stack, total = [id], 0
    while stack:
        _, importance, reports = by_id[stack.pop()]
        total += importance
        stack += reports
    return total

def get_importance(employees: list[str], id: int) -> int:
    # LeetCode passes Employee objects; the tests here pass [id, importance, subordinates]
    rows = [e if isinstance(e, list) else (e.id, e.importance, e.subordinates) for e in employees]
    by_id = {row[0]: row for row in rows}
    stack, total = [id], 0
    while stack:
        _, importance, reports = by_id[stack.pop()]
        total += importance
        stack += reports
    return total

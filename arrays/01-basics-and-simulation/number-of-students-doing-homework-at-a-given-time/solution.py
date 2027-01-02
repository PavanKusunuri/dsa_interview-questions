def busy_student(start_time: list[int], end_time: list[int], query_time: int) -> int:
    return sum(s <= query_time <= e for s, e in zip(start_time, end_time))

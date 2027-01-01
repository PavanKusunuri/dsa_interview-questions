def count_days_together(arrive_alice: str, leave_alice: str, arrive_bob: str, leave_bob: str) -> int:
    days = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]

    def day(date: str) -> int:
        return sum(days[:int(date[:2]) - 1]) + int(date[3:])

    overlap = min(day(leave_alice), day(leave_bob)) - max(day(arrive_alice), day(arrive_bob)) + 1
    return max(0, overlap)

def number_of_rounds(login_time: str, logout_time: str) -> int:
    def minutes(t: str) -> int:
        return int(t[:2]) * 60 + int(t[3:])

    start, end = minutes(login_time), minutes(logout_time)
    if end < start:
        end += 24 * 60
    return max(0, end // 15 - (start + 14) // 15)

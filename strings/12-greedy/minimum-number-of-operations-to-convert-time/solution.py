def convert_time(current: str, correct: str) -> int:
    def minutes(t: str) -> int:
        return int(t[:2]) * 60 + int(t[3:])

    remaining, operations = minutes(correct) - minutes(current), 0
    for step in (60, 15, 5, 1):
        used, remaining = divmod(remaining, step)
        operations += used
    return operations

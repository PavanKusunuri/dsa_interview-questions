def find_latest_time(s: str) -> str:
    for total in range(12 * 60 - 1, -1, -1):
        time = f"{total // 60:02d}:{total % 60:02d}"
        if all(p in ("?", c) for p, c in zip(s, time)):
            return time
    return ""

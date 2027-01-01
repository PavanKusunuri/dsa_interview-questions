def count_time(time: str) -> int:
    total = 0
    for h in range(24):
        for m in range(60):
            total += all(p in ("?", c) for p, c in zip(time, f"{h:02d}:{m:02d}"))
    return total

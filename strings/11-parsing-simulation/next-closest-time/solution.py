def next_closest_time(time: str) -> str:
    allowed = set(time)
    minutes = int(time[:2]) * 60 + int(time[3:])
    while True:
        minutes = (minutes + 1) % 1440
        candidate = "%02d:%02d" % divmod(minutes, 60)
        if set(candidate) <= allowed:
            return candidate

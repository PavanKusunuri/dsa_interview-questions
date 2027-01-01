def find_min_difference(time_points: list[str]) -> int:
    minutes = sorted(int(t[:2]) * 60 + int(t[3:]) for t in time_points)
    minutes.append(minutes[0] + 1440)
    return min(b - a for a, b in zip(minutes, minutes[1:]))

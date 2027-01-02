def maximum_gap(skill: str, station: str) -> int:
    n = len(skill)
    latest = [0] * n
    j = len(station)
    for i in range(n - 1, -1, -1):
        j = station.rfind(skill[i], 0, j)
        latest[i] = j
    best, earliest = 0, -1
    for i in range(n - 1):
        earliest = station.find(skill[i], earliest + 1)
        best = max(best, latest[i + 1] - earliest)
    return best

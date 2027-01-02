from math import inf

def minimum_finish_time(tires: list[list[int]], change_time: int, num_laps: int) -> int:
    stint = [inf] * (num_laps + 1)
    for f, r in tires:
        lap, total, x = f, 0, 1
        while x <= num_laps and lap <= f + change_time:
            total += lap
            stint[x] = min(stint[x], total)
            lap *= r
            x += 1
    best = [0] + [inf] * num_laps
    for laps in range(1, num_laps + 1):
        best[laps] = min(best[laps - x] + stint[x] + change_time for x in range(1, laps + 1))
    return best[num_laps] - change_time

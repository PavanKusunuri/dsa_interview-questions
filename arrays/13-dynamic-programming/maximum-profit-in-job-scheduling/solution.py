from bisect import bisect_right

def job_scheduling(start_time: list[int], end_time: list[int], profit: list[int]) -> int:
    ends, best = [0], [0]
    for end, start, gain in sorted(zip(end_time, start_time, profit)):
        total = best[bisect_right(ends, start) - 1] + gain
        if total > best[-1]:
            ends.append(end)
            best.append(total)
    return best[-1]

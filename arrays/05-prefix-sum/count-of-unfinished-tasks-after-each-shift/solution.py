from bisect import bisect_right
from itertools import accumulate

def count_tasks(tasks: list[int], shifts: list[int]) -> list[int]:
    done_at = list(accumulate(tasks))
    progress = 0
    result = []
    for shift in shifts:
        progress += shift
        if progress >= done_at[-1]:
            progress = 0
            result.append(0)
        else:
            result.append(len(tasks) - bisect_right(done_at, progress))
    return result

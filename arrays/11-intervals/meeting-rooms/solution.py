from itertools import pairwise

def can_attend_meetings(intervals):
    return all(a[1] <= b[0] for a, b in pairwise(sorted(intervals)))

from collections import defaultdict
from itertools import pairwise

def split_painting(segments: list[list[int]]) -> list[list[int]]:
    change = defaultdict(int)
    for start, end, colour in segments:
        change[start] += colour
        change[end] -= colour
    result, running = [], 0
    for a, b in pairwise(sorted(change)):
        running += change[a]
        if running:
            result.append([a, b, running])
    return result

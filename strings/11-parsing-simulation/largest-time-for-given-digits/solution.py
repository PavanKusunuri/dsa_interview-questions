from itertools import permutations

def largest_time_from_digits(arr: list[int]) -> str:
    times = [(a * 10 + b, c * 10 + d) for a, b, c, d in permutations(arr)]
    valid = [(h, m) for h, m in times if h < 24 and m < 60]
    return "%02d:%02d" % max(valid) if valid else ""

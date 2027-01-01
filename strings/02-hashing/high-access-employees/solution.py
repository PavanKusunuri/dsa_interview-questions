from collections import defaultdict

def find_high_access_employees(access_times: list[list[str]]) -> list[str]:
    times = defaultdict(list)
    for name, t in access_times:
        times[name].append(int(t[:2]) * 60 + int(t[2:]))
    result = []
    for name, used in times.items():
        used.sort()
        if any(b - a < 60 for a, b in zip(used, used[2:])):
            result.append(name)
    return result

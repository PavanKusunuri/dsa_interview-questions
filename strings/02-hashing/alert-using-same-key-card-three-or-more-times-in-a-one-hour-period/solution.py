from collections import defaultdict

def alert_names(key_name: list[str], key_time: list[str]) -> list[str]:
    times = defaultdict(list)
    for name, stamp in zip(key_name, key_time):
        times[name].append(int(stamp[:2]) * 60 + int(stamp[3:]))
    result = []
    for name, used in times.items():
        used.sort()
        if any(used[i + 2] - used[i] <= 60 for i in range(len(used) - 2)):
            result.append(name)
    return sorted(result)

from collections import defaultdict

def finding_users_active_minutes(logs: list[list[int]], k: int) -> list[int]:
    minutes = defaultdict(set)
    for user, time in logs:
        minutes[user].add(time)
    result = [0] * k
    for seen in minutes.values():
        result[len(seen) - 1] += 1
    return result

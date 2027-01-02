from collections import Counter

def count_servers(n: int, logs: list[list[int]], x: int, queries: list[int]) -> list[int]:
    events = sorted(logs, key=lambda log: log[1])
    result = [0] * len(queries)
    busy = Counter()
    left = right = 0
    for i in sorted(range(len(queries)), key=queries.__getitem__):
        end = queries[i]
        while right < len(events) and events[right][1] <= end:
            busy[events[right][0]] += 1
            right += 1
        while left < right and events[left][1] < end - x:
            server = events[left][0]
            busy[server] -= 1
            if not busy[server]:
                del busy[server]
            left += 1
        result[i] = n - len(busy)
    return result

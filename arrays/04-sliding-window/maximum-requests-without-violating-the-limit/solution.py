from collections import defaultdict, deque

def max_requests(requests, k, window):
    recent = defaultdict(deque)
    kept = 0
    for user, time in sorted(requests, key=lambda r: r[1]):
        queue = recent[user]
        while queue and queue[0] < time - window:
            queue.popleft()
        if len(queue) < k:
            queue.append(time)
            kept += 1
    return kept

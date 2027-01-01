from collections import deque

def is_transformable(s: str, t: str) -> bool:
    queues = [deque() for _ in range(10)]
    for i, c in enumerate(s):
        queues[int(c)].append(i)
    for c in t:
        d = int(c)
        if not queues[d] or any(queues[x] and queues[x][0] < queues[d][0] for x in range(d)):
            return False
        queues[d].popleft()
    return True

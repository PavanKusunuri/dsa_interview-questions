from collections import Counter, deque

def first_non_repeating(stream: str) -> str:
    count, queue, result = Counter(), deque(), []
    for c in stream:
        count[c] += 1
        queue.append(c)
        while queue and count[queue[0]] > 1:
            queue.popleft()
        result.append(queue[0] if queue else "#")
    return "".join(result)

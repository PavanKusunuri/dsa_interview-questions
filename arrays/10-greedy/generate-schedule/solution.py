def generate_schedule(n: int) -> list[list[int]]:
    if n < 5:
        return []
    left = [2 * (n - 1)] * n
    waiting = [(a, b) for a in range(n) for b in range(n) if a != b]
    result = []
    last = (-1, -1)
    while waiting:
        best = -1
        for i, (a, b) in enumerate(waiting):
            if left[a] + left[b] > best and a not in last and b not in last:
                best, pick = left[a] + left[b], i
        last = waiting.pop(pick)
        result.append(list(last))
        left[last[0]] -= 1
        left[last[1]] -= 1
    return result

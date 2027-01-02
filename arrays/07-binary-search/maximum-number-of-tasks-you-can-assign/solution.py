from collections import deque

def max_task_assign(tasks: list[int], workers: list[int], pills: int, strength: int) -> int:
    tasks = sorted(tasks)
    workers = sorted(workers)

    def possible(k):
        able, left, i = deque(), pills, len(workers) - 1
        for task in reversed(tasks[:k]):
            while i >= len(workers) - k and workers[i] + strength >= task:
                able.append(workers[i])
                i -= 1
            if not able:
                return False
            if able[0] >= task:
                able.popleft()
            elif left:
                left -= 1
                able.pop()
            else:
                return False
        return True

    low, high = 0, min(len(tasks), len(workers))
    while low < high:
        mid = (low + high + 1) // 2
        if possible(mid):
            low = mid
        else:
            high = mid - 1
    return low

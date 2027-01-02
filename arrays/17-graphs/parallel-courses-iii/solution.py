def minimum_time(n: int, relations: list[list[int]], time: list[int]) -> int:
    following = [[] for _ in range(n)]
    waiting = [0] * n
    for a, b in relations:
        following[a - 1].append(b - 1)
        waiting[b - 1] += 1
    ready = [i for i in range(n) if not waiting[i]]
    finish = time[:]
    for course in ready:
        for other in following[course]:
            finish[other] = max(finish[other], finish[course] + time[other])
            waiting[other] -= 1
            if not waiting[other]:
                ready.append(other)
    return max(finish)

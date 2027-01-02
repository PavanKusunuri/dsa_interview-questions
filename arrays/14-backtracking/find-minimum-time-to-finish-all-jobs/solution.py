def minimum_time_required(jobs: list[int], k: int) -> int:
    jobs = sorted(jobs, reverse=True)

    def fits(limit):
        loads = [0] * k

        def place(i):
            if i == len(jobs):
                return True
            tried = set()
            for w in range(k):
                if loads[w] not in tried and loads[w] + jobs[i] <= limit:
                    tried.add(loads[w])
                    loads[w] += jobs[i]
                    if place(i + 1):
                        return True
                    loads[w] -= jobs[i]
            return False

        return place(0)

    low, high = jobs[0], sum(jobs)
    while low < high:
        mid = (low + high) // 2
        if fits(mid):
            high = mid
        else:
            low = mid + 1
    return low

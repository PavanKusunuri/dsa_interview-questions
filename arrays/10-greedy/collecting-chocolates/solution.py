def min_cost(nums: list[int], x: int) -> int:
    n = len(nums)
    best = nums[:]
    answer = sum(best)
    for turns in range(1, n):
        for i in range(n):
            best[i] = min(best[i], nums[(i - turns) % n])
        answer = min(answer, sum(best) + turns * x)
    return answer

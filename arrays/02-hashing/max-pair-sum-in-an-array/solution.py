def max_sum(nums: list[int]) -> int:
    best, answer = {}, -1
    for x in nums:
        d = max(str(x))
        if d in best:
            answer = max(answer, best[d] + x)
        best[d] = max(best.get(d, 0), x)
    return answer

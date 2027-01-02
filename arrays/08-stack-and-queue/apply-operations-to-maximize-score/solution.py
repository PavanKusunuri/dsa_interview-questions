def maximum_score(nums: list[int], k: int) -> int:
    MOD = 10**9 + 7
    top = max(nums)
    score = [0] * (top + 1)
    for p in range(2, top + 1):
        if not score[p]:
            for m in range(p, top + 1, p):
                score[m] += 1
    n = len(nums)
    left, right, stack = [-1] * n, [n] * n, []
    for i, x in enumerate(nums):
        while stack and score[nums[stack[-1]]] < score[x]:
            right[stack.pop()] = i
        if stack:
            left[i] = stack[-1]
        stack.append(i)
    answer = 1
    for i in sorted(range(n), key=lambda i: -nums[i]):
        take = min(k, (i - left[i]) * (right[i] - i))
        answer = answer * pow(nums[i], take, MOD) % MOD
        k -= take
        if not k:
            break
    return answer

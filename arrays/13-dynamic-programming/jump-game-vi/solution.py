from collections import deque

def max_result(nums: list[int], k: int) -> int:
    score = [nums[0]] + [0] * (len(nums) - 1)
    window = deque([0])
    for i in range(1, len(nums)):
        if window[0] < i - k:
            window.popleft()
        score[i] = nums[i] + score[window[0]]
        while window and score[window[-1]] <= score[i]:
            window.pop()
        window.append(i)
    return score[-1]

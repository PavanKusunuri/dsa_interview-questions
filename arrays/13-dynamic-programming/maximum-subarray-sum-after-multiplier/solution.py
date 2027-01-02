from math import inf

def max_subarray_sum(nums: list[int], k: int) -> int:
    def solve(change):
        before = during = after = best = -inf
        for x in nums:
            y = change(x)
            during, after, before = y + max(0, before, during), x + max(after, during), x + max(0, before)
            best = max(best, during, after)
        return best

    answer = max(solve(lambda x: x * k), solve(lambda x: x // k if x >= 0 else -(-x // k)))
    for part in (nums[:-1], nums[1:]):
        running = -inf
        for x in part:
            running = x + max(0, running)
            answer = max(answer, running)
    return answer

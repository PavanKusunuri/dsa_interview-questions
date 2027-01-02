from math import inf

def maximum_score(nums: list[int], k: int) -> int:
    def solve(a):
        done = [0] * (k + 1)
        plus = [-inf] * (k + 1)
        minus = [-inf] * (k + 1)
        for i, x in enumerate(a):
            for j in range(min(k, i + 1), 0, -1):
                before = done[j - 1]
                if before + x > plus[j]:
                    plus[j] = before + x
                if before - x > minus[j]:
                    minus[j] = before - x
                if plus[j] - x > done[j]:
                    done[j] = plus[j] - x
                if minus[j] + x > done[j]:
                    done[j] = minus[j] + x
        return max(done)

    top = nums.index(max(nums))
    return max(solve(nums[i:] + nums[:i]) for i in (top, top + 1))

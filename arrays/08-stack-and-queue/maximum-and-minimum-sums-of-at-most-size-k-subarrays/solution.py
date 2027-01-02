from math import inf

def min_max_subarray_sum(nums: list[int], k: int) -> int:
    def maxima(a):
        a = a + [inf]
        stack, total = [], 0
        for i, x in enumerate(a):
            while stack and a[stack[-1]] <= x:
                j = stack.pop()
                left = j - (stack[-1] if stack else -1)
                right = i - j
                p, q = min(left, k), min(right, k)
                count = p * q
                over = p + q - 1 - k
                if over > 0:
                    count -= over * (over + 1) // 2
                total += a[j] * count
            stack.append(i)
        return total

    return maxima(nums) - maxima([-x for x in nums])

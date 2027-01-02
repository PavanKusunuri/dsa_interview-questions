from math import inf

def sub_array_ranges(nums: list[int]) -> int:
    def sum_of_maximums(values):
        stack, result = [], 0
        for i in range(len(values) + 1):
            x = values[i] if i < len(values) else inf
            while stack and values[stack[-1]] < x:
                j = stack.pop()
                left = stack[-1] if stack else -1
                result += values[j] * (j - left) * (i - j)
            stack.append(i)
        return result

    return sum_of_maximums(nums) + sum_of_maximums([-x for x in nums])

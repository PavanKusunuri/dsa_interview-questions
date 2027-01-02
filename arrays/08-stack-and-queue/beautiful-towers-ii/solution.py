def maximum_sum_of_heights(maxHeights: list[int]) -> int:
    def sums(values):
        stack, result, total = [], [], 0
        for i, h in enumerate(values):
            while stack and values[stack[-1]] > h:
                j = stack.pop()
                total -= values[j] * (j - (stack[-1] if stack else -1))
            total += h * (i - (stack[-1] if stack else -1))
            stack.append(i)
            result.append(total)
        return result

    left = sums(maxHeights)
    right = sums(maxHeights[::-1])[::-1]
    return max(a + b - h for a, b, h in zip(left, right, maxHeights))

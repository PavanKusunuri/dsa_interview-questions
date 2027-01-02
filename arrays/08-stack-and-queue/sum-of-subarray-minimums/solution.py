def sum_subarray_mins(arr: list[int]) -> int:
    stack, total = [], 0
    for i, x in enumerate(arr + [0]):
        while stack and arr[stack[-1]] >= x:
            j = stack.pop()
            left = stack[-1] if stack else -1
            total += arr[j] * (j - left) * (i - j)
        stack.append(i)
    return total % (10**9 + 7)

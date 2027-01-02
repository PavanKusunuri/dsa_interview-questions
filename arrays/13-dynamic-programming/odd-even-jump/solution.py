def odd_even_jumps(arr: list[int]) -> int:
    n = len(arr)

    def targets(order):
        result, stack = [None] * n, []
        for i in order:
            while stack and stack[-1] < i:
                result[stack.pop()] = i
            stack.append(i)
        return result

    higher = targets(sorted(range(n), key=lambda i: (arr[i], i)))
    lower = targets(sorted(range(n), key=lambda i: (-arr[i], i)))
    odd, even = [False] * n, [False] * n
    odd[-1] = even[-1] = True
    for i in range(n - 2, -1, -1):
        if higher[i] is not None:
            odd[i] = even[higher[i]]
        if lower[i] is not None:
            even[i] = odd[lower[i]]
    return sum(odd)

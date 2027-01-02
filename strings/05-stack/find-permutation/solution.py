def find_permutation(s: str) -> list[int]:
    result, stack = [], []
    for i in range(1, len(s) + 2):
        stack.append(i)
        if i > len(s) or s[i - 1] == "I":
            while stack:
                result.append(stack.pop())
    return result

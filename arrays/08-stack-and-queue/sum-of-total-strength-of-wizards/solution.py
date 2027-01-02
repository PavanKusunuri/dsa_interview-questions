from itertools import accumulate

def total_strength(strength: list[int]) -> int:
    n = len(strength)
    pp = list(accumulate(accumulate(strength, initial=0), initial=0))
    stack, total = [], 0
    for i in range(n + 1):
        x = strength[i] if i < n else 0
        while stack and strength[stack[-1]] >= x:
            j = stack.pop()
            left = stack[-1] if stack else -1
            total += strength[j] * ((pp[i + 1] - pp[j + 1]) * (j - left) - (pp[j + 1] - pp[left + 1]) * (i - j))
        stack.append(i)
    return total % (10**9 + 7)

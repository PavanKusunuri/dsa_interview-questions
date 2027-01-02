from collections import Counter
from math import comb

def subsequences_with_middle_mode(nums: list[int]) -> int:
    left, right = Counter(), Counter(nums)
    s_left = s_right = both = right_square = left_square = 0

    def add(u, sign):
        nonlocal s_left, s_right, both, right_square, left_square
        a, b = left[u], right[u]
        s_left += sign * (a * (a - 1) // 2)
        s_right += sign * (b * (b - 1) // 2)
        both += sign * a * b
        right_square += sign * a * b * b
        left_square += sign * a * a * b

    for u, b in right.items():
        s_right += b * (b - 1) // 2
    total = 0
    n = len(nums)
    for i, v in enumerate(nums):
        add(v, -1)
        right[v] -= 1
        a, b = left[v], right[v]
        size_left, size_right = i, n - 1 - i
        other_left, other_right = size_left - a, size_right - b
        total += comb(size_left, 2) * comb(size_right, 2) - comb(other_left, 2) * comb(other_right, 2)
        total -= a * (other_left * s_right + other_right * both - right_square)
        total -= b * (other_right * s_left + other_left * both - left_square)
        left[v] += 1
        add(v, 1)
    return total % (10**9 + 7)

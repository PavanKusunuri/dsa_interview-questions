def count_palindromes_of_length_five(s: str) -> int:
    mod = 10**9 + 7
    digits = [int(c) for c in s]
    right_one = [0] * 10
    right_two = [[0] * 10 for _ in range(10)]
    for d in reversed(digits):
        for y in range(10):
            right_two[d][y] += right_one[y]
        right_one[d] += 1
    left_one = [0] * 10
    left_two = [[0] * 10 for _ in range(10)]
    total = 0
    for d in digits:
        right_one[d] -= 1
        for y in range(10):
            right_two[d][y] -= right_one[y]
        total = (total + sum(left_two[a][b] * right_two[b][a] for a in range(10) for b in range(10))) % mod
        for a in range(10):
            left_two[a][d] += left_one[a]
        left_one[d] += 1
    return total

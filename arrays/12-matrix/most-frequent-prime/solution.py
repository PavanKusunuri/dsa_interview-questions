from collections import Counter
from itertools import product
from math import isqrt

def most_frequent_prime(mat: list[list[int]]) -> int:
    rows, cols = len(mat), len(mat[0])
    count = Counter()
    for r in range(rows):
        for c in range(cols):
            for dr, dc in product((-1, 0, 1), repeat=2):
                if not dr and not dc:
                    continue
                x, y, value = r + dr, c + dc, mat[r][c]
                while 0 <= x < rows and 0 <= y < cols:
                    value = value * 10 + mat[x][y]
                    count[value] += 1
                    x, y = x + dr, y + dc
    primes = [v for v in count if all(v % d for d in range(2, isqrt(v) + 1))]
    return max(primes, key=lambda v: (count[v], v), default=-1)

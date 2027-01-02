from collections import Counter

def count_sequences(nums: list[int], k: int) -> int:
    target = []
    for p in (2, 3, 5):
        e = 0
        while k % p == 0:
            k //= p
            e += 1
        target.append(e)
    if k > 1:
        return 0
    powers = {1: (0, 0, 0), 2: (1, 0, 0), 3: (0, 1, 0), 4: (2, 0, 0), 5: (0, 0, 1), 6: (1, 1, 0)}
    ways = Counter({(0, 0, 0): 1})
    for x in nums:
        a, b, c = powers[x]
        grown = Counter()
        for (i, j, l), count in ways.items():
            for s in (-1, 0, 1):
                grown[i + s * a, j + s * b, l + s * c] += count
        ways = grown
    return ways[tuple(target)]

from collections import Counter

def recover_array(n: int, sums: list[int]) -> list[int]:
    sums = sorted(sums)
    result = []
    for _ in range(n):
        d = sums[1] - sums[0]
        left = Counter(sums)
        low, high = [], []
        for x in sums:
            if left[x]:
                left[x] -= 1
                left[x + d] -= 1
                low.append(x)
                high.append(x + d)
        if 0 in low:
            result.append(d)
            sums = low
        else:
            result.append(-d)
            sums = high
    return result

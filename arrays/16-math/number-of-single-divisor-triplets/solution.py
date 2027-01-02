from collections import Counter

def single_divisor_triplet(nums):
    count = Counter(nums)
    total = 0
    for a in count:
        for b in count:
            for c in count:
                s = a + b + c
                if (s % a == 0) + (s % b == 0) + (s % c == 0) == 1:
                    total += count[a] * (count[b] - (a == b)) * (count[c] - (a == c) - (b == c))
    return total

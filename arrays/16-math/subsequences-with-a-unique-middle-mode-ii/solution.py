from collections import Counter
from math import comb

def subsequences_with_middle_mode(nums):
    n = len(nums)
    left, right = Counter(), Counter(nums)
    pairs_left = 0
    pairs_right = sum(comb(c, 2) for c in right.values())
    mixed = weighted_right = weighted_left = 0
    total = 0

    def terms(v):
        a, b = left[v], right[v]
        return comb(a, 2), comb(b, 2), a * b, a * b * b, b * a * a

    def move(v, from_left, from_right):
        nonlocal pairs_left, pairs_right, mixed, weighted_right, weighted_left
        old = terms(v)
        left[v] += from_left
        right[v] += from_right
        new = terms(v)
        pairs_left += new[0] - old[0]
        pairs_right += new[1] - old[1]
        mixed += new[2] - old[2]
        weighted_right += new[3] - old[3]
        weighted_left += new[4] - old[4]

    for m, x in enumerate(nums):
        move(x, 0, -1)
        l, r = left[x], right[x]
        after = n - m - 1
        count = comb(m, 2) * comb(after, 2) - comb(m - l, 2) * comb(after - r, 2)
        other = mixed - l * r
        bad_left = (m - l) * (pairs_right - comb(r, 2)) + (after - r) * other - (weighted_right - l * r * r)
        bad_right = (after - r) * (pairs_left - comb(l, 2)) + (m - l) * other - (weighted_left - r * l * l)
        total += count - l * bad_left - r * bad_right
        move(x, 1, 0)
    return total % (10**9 + 7)

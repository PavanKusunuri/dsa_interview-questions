from math import gcd

def count_beautiful_pairs(nums: list[int]) -> int:
    first = [0] * 10
    total = 0
    for x in nums:
        total += sum(first[d] for d in range(1, 10) if gcd(d, x % 10) == 1)
        first[int(str(x)[0])] += 1
    return total

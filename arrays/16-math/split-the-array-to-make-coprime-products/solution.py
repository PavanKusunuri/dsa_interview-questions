def find_valid_split(nums: list[int]) -> int:
    last, factors = {}, []
    for i, x in enumerate(nums):
        found, p = [], 2
        while p * p <= x:
            if x % p == 0:
                found.append(p)
                while x % p == 0:
                    x //= p
            p += 1
        if x > 1:
            found.append(x)
        for p in found:
            last[p] = i
        factors.append(found)
    reach = 0
    for i in range(len(nums) - 1):
        for p in factors[i]:
            reach = max(reach, last[p])
        if reach <= i:
            return i
    return -1

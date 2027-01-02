from collections import Counter

def can_distribute(nums: list[int], quantity: list[int]) -> bool:
    m = len(quantity)
    need = [0] * (1 << m)
    for mask in range(1, 1 << m):
        low = mask & -mask
        need[mask] = need[mask ^ low] + quantity[low.bit_length() - 1]
    served = {0}
    for count in sorted(Counter(nums).values(), reverse=True):
        following = set(served)
        for done in served:
            rest = ((1 << m) - 1) ^ done
            sub = rest
            while sub:
                if need[sub] <= count:
                    following.add(done | sub)
                sub = (sub - 1) & rest
        served = following
        if (1 << m) - 1 in served:
            return True
    return False

from math import lcm

def find_kth_smallest(coins: list[int], k: int) -> int:
    terms = [(1, 0)]
    for c in coins:
        terms += [(lcm(value, c), size + 1) for value, size in terms]
    low, high = 1, min(coins) * k
    while low < high:
        mid = (low + high) // 2
        count = sum(mid // value if size % 2 else -(mid // value) for value, size in terms[1:])
        if count >= k:
            high = mid
        else:
            low = mid + 1
    return low

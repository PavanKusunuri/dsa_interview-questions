from heapq import heappush, heappop

def nth_super_ugly_number(n: int, primes: list[int]) -> int:
    heap = [(p, i) for i, p in enumerate(primes)]
    value = 1
    for _ in range(n - 1):
        value, i = heappop(heap)
        for j in range(i + 1):
            heappush(heap, (value * primes[j], j))
    return value

from heapq import heappush, heappop, heapify

def get_final_state(nums: list[int], k: int, multiplier: int) -> list[int]:
    MOD = 10**9 + 7
    if multiplier == 1:
        return [x % MOD for x in nums]
    heap = [(x, i) for i, x in enumerate(nums)]
    heapify(heap)
    top = max(nums)
    while k and heap[0][0] * multiplier <= top:
        x, i = heappop(heap)
        heappush(heap, (x * multiplier, i))
        k -= 1
    heap.sort()
    full, extra = divmod(k, len(nums))
    result = [0] * len(nums)
    for rank, (x, i) in enumerate(heap):
        result[i] = x * pow(multiplier, full + (rank < extra), MOD) % MOD
    return result

from heapq import heappush, heappop

def make_pref_sum_non_negative(nums):
    heap = []
    total = moves = 0
    for x in nums:
        total += x
        if x < 0:
            heappush(heap, x)
        if total < 0:
            total -= heappop(heap)
            moves += 1
    return moves

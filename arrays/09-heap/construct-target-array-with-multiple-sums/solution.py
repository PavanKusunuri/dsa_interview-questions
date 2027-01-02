from heapq import heappush, heappop, heapify

def is_possible(target: list[int]) -> bool:
    if len(target) == 1:
        return target[0] == 1
    total = sum(target)
    heap = [-x for x in target]
    heapify(heap)
    while heap[0] < -1:
        big = -heappop(heap)
        rest = total - big
        if rest == 1:
            return True
        if rest >= big or big % rest == 0:
            return False
        value = big % rest
        total = rest + value
        heappush(heap, -value)
    return True

from heapq import heappush, heappop, heapify

def kth_smallest_prime_fraction(arr: list[int], k: int) -> list[int]:
    heap = [(arr[0] / arr[j], 0, j) for j in range(1, len(arr))]
    heapify(heap)
    for _ in range(k - 1):
        _, i, j = heappop(heap)
        if i + 1 < j:
            heappush(heap, (arr[i + 1] / arr[j], i + 1, j))
    return [arr[heap[0][1]], arr[heap[0][2]]]

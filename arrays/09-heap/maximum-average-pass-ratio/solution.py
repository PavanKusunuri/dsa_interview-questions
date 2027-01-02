from heapq import heapify, heapreplace

def max_average_ratio(classes: list[list[int]], extra_students: int) -> float:
    def gain(p, t):
        return (p + 1) / (t + 1) - p / t

    heap = [(-gain(p, t), p, t) for p, t in classes]
    heapify(heap)
    for _ in range(extra_students):
        _, p, t = heap[0]
        heapreplace(heap, (-gain(p + 1, t + 1), p + 1, t + 1))
    return sum(p / t for _, p, t in heap) / len(heap)

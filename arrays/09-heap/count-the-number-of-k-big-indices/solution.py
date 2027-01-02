from heapq import heappush, heapreplace

def k_big_indices(nums, k):
    def marks(values):
        heap = []
        result = []
        for x in values:
            result.append(len(heap) == k and -heap[0] < x)
            if len(heap) < k:
                heappush(heap, -x)
            elif -heap[0] > x:
                heapreplace(heap, -x)
        return result

    return sum(a and b for a, b in zip(marks(nums), reversed(marks(nums[::-1]))))

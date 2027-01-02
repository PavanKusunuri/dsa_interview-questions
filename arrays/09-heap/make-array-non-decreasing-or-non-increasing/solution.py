from heapq import heappush, heapreplace

def convert_array(nums):
    def cost(values):
        heap = []
        total = 0
        for x in values:
            heappush(heap, -x)
            if -heap[0] > x:
                total += -heapreplace(heap, -x) - x
        return total

    return min(cost(nums), cost(nums[::-1]))

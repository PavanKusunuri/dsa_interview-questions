from heapq import heappush, heappop

def min_interval(intervals: list[list[int]], queries: list[int]) -> list[int]:
    intervals = sorted(intervals)
    result, heap, i = {}, [], 0
    for q in sorted(queries):
        while i < len(intervals) and intervals[i][0] <= q:
            left, right = intervals[i]
            heappush(heap, (right - left + 1, right))
            i += 1
        while heap and heap[0][1] < q:
            heappop(heap)
        result[q] = heap[0][0] if heap else -1
    return [result[q] for q in queries]

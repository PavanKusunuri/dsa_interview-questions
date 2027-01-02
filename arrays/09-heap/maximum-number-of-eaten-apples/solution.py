from heapq import heappush, heappop

def eaten_apples(apples: list[int], days: list[int]) -> int:
    heap = []  # [rot day, count]
    day = eaten = 0
    while day < len(apples) or heap:
        if day < len(apples) and apples[day]:
            heappush(heap, [day + days[day], apples[day]])
        while heap and (heap[0][0] <= day or not heap[0][1]):
            heappop(heap)
        if heap:
            heap[0][1] -= 1
            eaten += 1
        day += 1
    return eaten

from heapq import heapify, heappushpop

def minimum_difference(nums: list[int]) -> int:
    n = len(nums) // 3
    heap = [-x for x in nums[:n]]
    heapify(heap)
    total = sum(nums[:n])
    smallest = [total]
    for x in nums[n:2 * n]:
        total += x + heappushpop(heap, -x)
        smallest.append(total)
    heap = nums[2 * n:]
    heapify(heap)
    total = sum(heap)
    best = smallest[n] - total
    for i in range(2 * n - 1, n - 1, -1):
        total += nums[i] - heappushpop(heap, nums[i])
        best = min(best, smallest[i - n] - total)
    return best

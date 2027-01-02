from heapq import nsmallest

def kth_smallest(mat: list[list[int]], k: int) -> int:
    sums = [0]
    for row in mat:
        sums = nsmallest(k, (s + v for s in sums for v in row))
    return sums[k - 1]

def kth_smallest(matrix: list[list[int]], k: int) -> int:
    n = len(matrix)
    low, high = matrix[0][0], matrix[-1][-1]
    while low < high:
        mid = (low + high) // 2
        count, c = 0, n - 1
        for row in matrix:
            while c >= 0 and row[c] > mid:
                c -= 1
            count += c + 1
        if count >= k:
            high = mid
        else:
            low = mid + 1
    return low

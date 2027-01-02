def fixed_point(arr):
    low, high = 0, len(arr)
    while low < high:
        mid = (low + high) // 2
        if arr[mid] < mid:
            low = mid + 1
        else:
            high = mid
    return low if low < len(arr) and arr[low] == low else -1

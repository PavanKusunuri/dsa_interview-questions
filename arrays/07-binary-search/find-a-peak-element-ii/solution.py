def find_peak_grid(mat: list[list[int]]) -> list[int]:
    low, high = 0, len(mat) - 1
    while low < high:
        mid = (low + high) // 2
        if max(mat[mid]) < max(mat[mid + 1]):
            low = mid + 1
        else:
            high = mid
    return [low, mat[low].index(max(mat[low]))]

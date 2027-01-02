def count_elements(arr):
    present = set(arr)
    return sum(x + 1 in present for x in arr)

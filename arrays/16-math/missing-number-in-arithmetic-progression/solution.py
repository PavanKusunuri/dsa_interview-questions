def missing_number(arr):
    return (arr[0] + arr[-1]) * (len(arr) + 1) // 2 - sum(arr)

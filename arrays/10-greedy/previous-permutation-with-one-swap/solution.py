def prev_perm_opt1(arr: list[int]) -> list[int]:
    for i in range(len(arr) - 2, -1, -1):
        if arr[i] > arr[i + 1]:
            j = max((k for k in range(i + 1, len(arr)) if arr[k] < arr[i]), key=lambda k: (arr[k], -k))
            arr[i], arr[j] = arr[j], arr[i]
            break
    return arr

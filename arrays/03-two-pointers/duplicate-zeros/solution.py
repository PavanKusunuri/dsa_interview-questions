def duplicate_zeros(arr: list[int]) -> None:
    n = len(arr)
    write = n + arr.count(0)
    for read in range(n - 1, -1, -1):
        write -= 1
        if write < n:
            arr[write] = arr[read]
        if arr[read] == 0:
            write -= 1
            if write < n:
                arr[write] = 0

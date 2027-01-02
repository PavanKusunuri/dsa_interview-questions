def pancake_sort(arr: list[int]) -> list[int]:
    a = list(arr)
    flips = []
    for size in range(len(a), 1, -1):
        i = a.index(size)
        if i == size - 1:
            continue
        flips += [i + 1, size]
        a[:i + 1] = a[:i + 1][::-1]
        a[:size] = a[:size][::-1]
    return flips

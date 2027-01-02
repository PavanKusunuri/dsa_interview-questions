def max_chunks_to_sorted(arr: list[int]) -> int:
    maxima = []
    for x in arr:
        top = x
        while maxima and maxima[-1] > x:
            top = max(top, maxima.pop())
        maxima.append(top)
    return len(maxima)

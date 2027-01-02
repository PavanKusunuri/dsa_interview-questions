def len_longest_fib_subseq(arr: list[int]) -> int:
    index = {x: i for i, x in enumerate(arr)}
    length = {}
    best = 0
    for k, z in enumerate(arr):
        for j in range(k):
            i = index.get(z - arr[j])
            if i is not None and i < j:
                length[j, k] = length.get((i, j), 2) + 1
                best = max(best, length[j, k])
    return best

def max_product(nums: list[int]) -> int:
    size = 1 << max(nums).bit_length()
    best = [0] * size
    for x in nums:
        best[x] = x
    step = 1
    while step < size:
        for base in range(step, size, 2 * step):
            best[base:base + step] = map(max, best[base:base + step], best[base - step:base])
        step *= 2
    return max(x * best[size - 1 ^ x] for x in nums)

def length_of_l_i_s(nums: list[int], k: int) -> int:
    size = 1 << max(nums).bit_length()
    tree = [0] * (2 * size)
    best = 0
    for x in nums:
        low, high = max(0, x - k) + size, x + size
        length = 0
        while low < high:
            if low & 1:
                length = max(length, tree[low])
                low += 1
            if high & 1:
                high -= 1
                length = max(length, tree[high])
            low, high = low // 2, high // 2
        length += 1
        best = max(best, length)
        i = x + size
        while i:
            tree[i] = max(tree[i], length)
            i //= 2
    return best

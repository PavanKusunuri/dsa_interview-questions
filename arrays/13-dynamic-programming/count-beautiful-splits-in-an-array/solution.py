def beautiful_splits(nums: list[int]) -> int:
    def z_function(a):
        z = [0] * len(a)
        left = right = 0
        for i in range(1, len(a)):
            length = min(right - i, z[i - left]) if i < right else 0
            while i + length < len(a) and a[length] == a[i + length]:
                length += 1
            z[i] = length
            if i + length > right:
                left, right = i, i + length
        return z

    n = len(nums)
    first = z_function(nums)
    total = 0
    for i in range(1, n - 1):
        tail = z_function(nums[i:])
        head = first[i] >= i
        for j in range(i + 1, n):
            if (head and j >= 2 * i) or tail[j - i] >= j - i:
                total += 1
    return total

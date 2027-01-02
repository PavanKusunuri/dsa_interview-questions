def sortable_integers(nums: list[int]) -> int:
    n = len(nums)
    ordered = sorted(nums)

    def rotation(a, b):
        fail = [0] * len(a)
        k = 0
        for i in range(1, len(a)):
            while k and a[i] != a[k]:
                k = fail[k - 1]
            k += a[i] == a[k]
            fail[i] = k
        k = 0
        for i in range(2 * len(a) - 1):
            x = b[i % len(a)]
            while k and x != a[k]:
                k = fail[k - 1]
            k += x == a[k]
            if k == len(a):
                return True
        return False

    total = 0
    for size in range(1, n + 1):
        if n % size == 0 and all(rotation(ordered[i:i + size], nums[i:i + size]) for i in range(0, n, size)):
            total += size
    return total

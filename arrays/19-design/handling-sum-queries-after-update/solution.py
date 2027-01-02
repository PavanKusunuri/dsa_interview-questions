def handle_query(nums1: list[int], nums2: list[int], queries: list[list[int]]) -> list[int]:
    n = len(nums1)
    ones = [0] * (4 * n)
    pending = [False] * (4 * n)

    def build(node, low, high):
        if low == high:
            ones[node] = nums1[low]
            return
        mid = (low + high) // 2
        build(2 * node, low, mid)
        build(2 * node + 1, mid + 1, high)
        ones[node] = ones[2 * node] + ones[2 * node + 1]

    def apply(node, size):
        ones[node] = size - ones[node]
        pending[node] = not pending[node]

    def flip(node, low, high, left, right):
        if right < low or high < left:
            return
        if left <= low and high <= right:
            apply(node, high - low + 1)
            return
        mid = (low + high) // 2
        if pending[node]:
            apply(2 * node, mid - low + 1)
            apply(2 * node + 1, high - mid)
            pending[node] = False
        flip(2 * node, low, mid, left, right)
        flip(2 * node + 1, mid + 1, high, left, right)
        ones[node] = ones[2 * node] + ones[2 * node + 1]

    build(1, 0, n - 1)
    total = sum(nums2)
    result = []
    for kind, a, b in queries:
        if kind == 1:
            flip(1, 0, n - 1, a, b)
        elif kind == 2:
            total += a * ones[1]
        else:
            result.append(total)
    return result

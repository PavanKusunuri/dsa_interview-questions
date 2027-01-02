def reverse_pairs(nums: list[int]) -> int:
    def sort(values):
        if len(values) < 2:
            return values, 0
        mid = len(values) // 2
        left, a = sort(values[:mid])
        right, b = sort(values[mid:])
        count, j = a + b, 0
        for x in left:
            while j < len(right) and x > 2 * right[j]:
                j += 1
            count += j
        return sorted(left + right), count

    return sort(nums)[1]

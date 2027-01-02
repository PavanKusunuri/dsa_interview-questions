from itertools import accumulate

def count_range_sum(nums: list[int], lower: int, upper: int) -> int:
    def sort(values):
        if len(values) < 2:
            return values, 0
        mid = len(values) // 2
        left, a = sort(values[:mid])
        right, b = sort(values[mid:])
        count, low, high = a + b, 0, 0
        for x in left:
            while low < len(right) and right[low] - x < lower:
                low += 1
            while high < len(right) and right[high] - x <= upper:
                high += 1
            count += high - low
        return sorted(left + right), count

    return sort([0, *accumulate(nums)])[1]

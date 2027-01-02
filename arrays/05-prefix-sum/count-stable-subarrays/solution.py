def count_stable_subarrays(nums: list[int], queries: list[list[int]]) -> list[int]:
    n = len(nums)
    start, total = 0, [0]
    for i in range(n):
        if i and nums[i] < nums[i - 1]:
            start = i
        total.append(total[-1] + i - start + 1)
    end = [n - 1] * n
    for i in range(n - 2, -1, -1):
        end[i] = end[i + 1] if nums[i] <= nums[i + 1] else i
    result = []
    for left, right in queries:
        stop = min(end[left], right)
        first = stop - left + 1
        result.append(first * (first + 1) // 2 + total[right + 1] - total[stop + 1])
    return result

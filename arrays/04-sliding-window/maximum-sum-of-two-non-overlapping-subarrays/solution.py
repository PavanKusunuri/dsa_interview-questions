from itertools import accumulate

def max_sum_two_no_overlap(nums: list[int], first_len: int, second_len: int) -> int:
    prefix = [0, *accumulate(nums)]

    def best_order(a, b):
        best = left = 0
        for end in range(a + b, len(nums) + 1):
            left = max(left, prefix[end - b] - prefix[end - b - a])
            best = max(best, left + prefix[end] - prefix[end - b])
        return best

    return max(best_order(first_len, second_len), best_order(second_len, first_len))

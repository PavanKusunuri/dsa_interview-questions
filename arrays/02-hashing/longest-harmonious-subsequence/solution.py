from collections import Counter

def find_l_h_s(nums: list[int]) -> int:
    count = Counter(nums)
    return max((count[x] + count[x + 1] for x in count if x + 1 in count), default=0)

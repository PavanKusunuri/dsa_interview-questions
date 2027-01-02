from collections import Counter

def rearrange_array(nums: list[int]) -> list[int]:
    seen = Counter()
    keyed = []
    for x in nums:
        keyed.append((seen[x], x))
        seen[x] += 1
    return [x for _, x in sorted(keyed)]

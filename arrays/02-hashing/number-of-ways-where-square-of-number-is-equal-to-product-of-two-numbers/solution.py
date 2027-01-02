from collections import Counter

def num_triplets(nums1: list[int], nums2: list[int]) -> int:
    def count(squares, others):
        total = 0
        for value, times in Counter(x * x for x in squares).items():
            seen = Counter()
            for y in others:
                if value % y == 0:
                    total += times * seen[value // y]
                seen[y] += 1
        return total

    return count(nums1, nums2) + count(nums2, nums1)

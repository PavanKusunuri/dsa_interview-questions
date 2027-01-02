from collections import Counter

class FindSumPairs:
    def __init__(self, nums1, nums2):
        self.nums1 = nums1
        self.nums2 = list(nums2)
        self.seen = Counter(nums2)

    def add(self, index, val):
        self.seen[self.nums2[index]] -= 1
        self.nums2[index] += val
        self.seen[self.nums2[index]] += 1

    def count(self, tot):
        return sum(self.seen[tot - x] for x in self.nums1)

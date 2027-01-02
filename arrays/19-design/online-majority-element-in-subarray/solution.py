from bisect import bisect_left, bisect_right
from collections import defaultdict
from random import randint

class MajorityChecker:
    def __init__(self, arr):
        self.arr = arr
        self.at = defaultdict(list)
        for i, x in enumerate(arr):
            self.at[x].append(i)

    def query(self, left, right, threshold):
        for _ in range(30):
            x = self.arr[randint(left, right)]
            if bisect_right(self.at[x], right) - bisect_left(self.at[x], left) >= threshold:
                return x
        return -1

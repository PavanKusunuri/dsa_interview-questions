from bisect import bisect_left, bisect_right
from collections import defaultdict

class RangeFreqQuery:
    def __init__(self, arr):
        self.at = defaultdict(list)
        for i, x in enumerate(arr):
            self.at[x].append(i)

    def query(self, left, right, value):
        places = self.at.get(value, [])
        return bisect_right(places, right) - bisect_left(places, left)

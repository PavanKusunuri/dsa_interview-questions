from bisect import bisect_right
from itertools import accumulate
from random import randrange, randint

class Solution:
    def __init__(self, rects):
        self.rects = rects
        self.total = list(accumulate((x - a + 1) * (y - b + 1) for a, b, x, y in rects))

    def pick(self):
        a, b, x, y = self.rects[bisect_right(self.total, randrange(self.total[-1]))]
        return [randint(a, x), randint(b, y)]

from bisect import bisect_right
from itertools import accumulate
from random import randrange

class Solution:
    def __init__(self, w):
        self.total = list(accumulate(w))

    def pick_index(self):
        return bisect_right(self.total, randrange(self.total[-1]))

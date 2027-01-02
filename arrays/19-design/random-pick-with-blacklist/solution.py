from random import randrange

class Solution:
    def __init__(self, n, blacklist):
        self.size = n - len(blacklist)
        banned = set(blacklist)
        spare = (x for x in range(self.size, n) if x not in banned)
        self.remap = {b: next(spare) for b in blacklist if b < self.size}

    def pick(self):
        x = randrange(self.size)
        return self.remap.get(x, x)

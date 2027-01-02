from random import randrange

class Solution:
    def __init__(self, nums):
        self.original = list(nums)

    def reset(self):
        return list(self.original)

    def shuffle(self):
        out = list(self.original)
        for i in range(len(out) - 1, 0, -1):
            j = randrange(i + 1)
            out[i], out[j] = out[j], out[i]
        return out

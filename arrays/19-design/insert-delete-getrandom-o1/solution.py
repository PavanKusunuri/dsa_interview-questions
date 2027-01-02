from random import choice

class RandomizedSet:
    def __init__(self):
        self.values, self.index = [], {}

    def insert(self, val):
        if val in self.index:
            return False
        self.index[val] = len(self.values)
        self.values.append(val)
        return True

    def remove(self, val):
        if val not in self.index:
            return False
        i, last = self.index.pop(val), self.values.pop()
        if i < len(self.values):
            self.values[i] = last
            self.index[last] = i
        return True

    def get_random(self):
        return choice(self.values)

from collections import defaultdict
from random import choice

class RandomizedCollection:
    def __init__(self):
        self.values = []
        self.at = defaultdict(set)

    def insert(self, val):
        fresh = not self.at[val]
        self.at[val].add(len(self.values))
        self.values.append(val)
        return fresh

    def remove(self, val):
        if not self.at[val]:
            return False
        hole = self.at[val].pop()
        last = self.values.pop()
        if hole < len(self.values):
            self.values[hole] = last
            self.at[last].remove(len(self.values))
            self.at[last].add(hole)
        return True

    def get_random(self):
        return choice(self.values)

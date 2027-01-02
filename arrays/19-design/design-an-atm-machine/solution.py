class ATM:
    VALUES = (20, 50, 100, 200, 500)

    def __init__(self):
        self.counts = [0] * 5

    def deposit(self, banknotes_count):
        self.counts = [a + b for a, b in zip(self.counts, banknotes_count)]

    def withdraw(self, amount):
        take = [0] * 5
        for i in range(4, -1, -1):
            take[i] = min(self.counts[i], amount // self.VALUES[i])
            amount -= take[i] * self.VALUES[i]
        if amount:
            return [-1]
        self.counts = [a - b for a, b in zip(self.counts, take)]
        return take

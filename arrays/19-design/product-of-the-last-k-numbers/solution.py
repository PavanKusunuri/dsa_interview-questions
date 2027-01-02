class ProductOfNumbers:
    def __init__(self):
        self.prefix = [1]

    def add(self, num):
        if num:
            self.prefix.append(self.prefix[-1] * num)
        else:
            self.prefix = [1]

    def get_product(self, k):
        if k >= len(self.prefix):
            return 0
        return self.prefix[-1] // self.prefix[-1 - k]

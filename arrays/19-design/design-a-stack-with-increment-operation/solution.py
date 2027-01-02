class CustomStack:
    def __init__(self, max_size):
        self.max_size = max_size
        self.items = []
        self.extra = []

    def push(self, x):
        if len(self.items) < self.max_size:
            self.items.append(x)
            self.extra.append(0)

    def pop(self):
        if not self.items:
            return -1
        add = self.extra.pop()
        if self.extra:
            self.extra[-1] += add
        return self.items.pop() + add

    def increment(self, k, val):
        top = min(k, len(self.items))
        if top:
            self.extra[top - 1] += val

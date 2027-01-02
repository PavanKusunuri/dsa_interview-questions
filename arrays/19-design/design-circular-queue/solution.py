class MyCircularQueue:
    def __init__(self, k):
        self.data, self.head, self.size = [0] * k, 0, 0

    def en_queue(self, value):
        if self.is_full():
            return False
        self.data[(self.head + self.size) % len(self.data)] = value
        self.size += 1
        return True

    def de_queue(self):
        if self.is_empty():
            return False
        self.head = (self.head + 1) % len(self.data)
        self.size -= 1
        return True

    def front(self):
        return -1 if self.is_empty() else self.data[self.head]

    def rear(self):
        return -1 if self.is_empty() else self.data[(self.head + self.size - 1) % len(self.data)]

    def is_empty(self):
        return self.size == 0

    def is_full(self):
        return self.size == len(self.data)

    Front, Rear = front, rear  # LeetCode spells these with capitals

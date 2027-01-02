class MyCircularDeque:
    def __init__(self, k):
        self.data, self.head, self.size = [0] * k, 0, 0

    def insert_front(self, value):
        if self.is_full():
            return False
        self.head = (self.head - 1) % len(self.data)
        self.data[self.head] = value
        self.size += 1
        return True

    def insert_last(self, value):
        if self.is_full():
            return False
        self.data[(self.head + self.size) % len(self.data)] = value
        self.size += 1
        return True

    def delete_front(self):
        if self.is_empty():
            return False
        self.head = (self.head + 1) % len(self.data)
        self.size -= 1
        return True

    def delete_last(self):
        if self.is_empty():
            return False
        self.size -= 1
        return True

    def get_front(self):
        return -1 if self.is_empty() else self.data[self.head]

    def get_rear(self):
        return -1 if self.is_empty() else self.data[(self.head + self.size - 1) % len(self.data)]

    def is_empty(self):
        return self.size == 0

    def is_full(self):
        return self.size == len(self.data)

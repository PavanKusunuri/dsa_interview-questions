from collections import deque

class FrontMiddleBackQueue:
    def __init__(self):
        self.front = deque()
        self.back = deque()

    def _balance(self):
        while len(self.front) > len(self.back):
            self.back.appendleft(self.front.pop())
        while len(self.back) > len(self.front) + 1:
            self.front.append(self.back.popleft())

    def push_front(self, val):
        self.front.appendleft(val)
        self._balance()

    def push_middle(self, val):
        self.front.append(val)
        self._balance()

    def push_back(self, val):
        self.back.append(val)
        self._balance()

    def pop_front(self):
        if not self.back:
            return -1
        value = self.front.popleft() if self.front else self.back.popleft()
        self._balance()
        return value

    def pop_middle(self):
        if not self.back:
            return -1
        value = self.front.pop() if len(self.front) == len(self.back) else self.back.popleft()
        self._balance()
        return value

    def pop_back(self):
        if not self.back:
            return -1
        value = self.back.pop()
        self._balance()
        return value

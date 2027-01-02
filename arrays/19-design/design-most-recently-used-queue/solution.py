from math import isqrt

class MRUQueue:
    def __init__(self, n):
        self.size = isqrt(n) + 1
        self.blocks = [list(range(i, min(i + self.size, n + 1))) for i in range(1, n + 1, self.size)]

    def fetch(self, k: int) -> int:
        k -= 1
        for i, block in enumerate(self.blocks):
            if k < len(block):
                break
            k -= len(block)
        value = block.pop(k)
        if not block:
            del self.blocks[i]
        if not self.blocks or len(self.blocks[-1]) >= self.size:
            self.blocks.append([])
        self.blocks[-1].append(value)
        return value

class Fenwick:
    def __init__(self, n: int):
        self.tree = [0] * (n + 1)

    def add(self, i: int, delta: int) -> None:
        i += 1
        while i < len(self.tree):
            self.tree[i] += delta
            i += i & -i

    def sum(self, i: int) -> int:
        """Sum of the first i values."""
        total = 0
        while i > 0:
            total += self.tree[i]
            i -= i & -i
        return total

class NumArray:
    def __init__(self, nums):
        self.nums = [0] * len(nums)
        self.tree = Fenwick(len(nums))
        for i, x in enumerate(nums):
            self.update(i, x)

    def update(self, index, val):
        self.tree.add(index, val - self.nums[index])
        self.nums[index] = val

    def sum_range(self, left, right):
        return self.tree.sum(right + 1) - self.tree.sum(left)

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

def count_smaller(nums: list[int]) -> list[int]:
    rank = {v: i for i, v in enumerate(sorted(set(nums)))}
    tree = Fenwick(len(rank))
    result = []
    for x in reversed(nums):
        result.append(tree.sum(rank[x]))
        tree.add(rank[x], 1)
    return result[::-1]

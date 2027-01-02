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

def create_sorted_array(instructions: list[int]) -> int:
    tree = Fenwick(max(instructions))
    total = 0
    for i, x in enumerate(instructions):
        total += min(tree.sum(x - 1), i - tree.sum(x))
        tree.add(x - 1, 1)
    return total % (10**9 + 7)

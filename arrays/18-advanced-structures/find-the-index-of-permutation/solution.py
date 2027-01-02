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
def get_permutation_index(perm):
    MOD = 10**9 + 7
    n = len(perm)
    unused = Fenwick(n)
    for i in range(n):
        unused.add(i, 1)
    factorial = [1] * n
    for i in range(1, n):
        factorial[i] = factorial[i - 1] * i % MOD
    index = 0
    for i, x in enumerate(perm):
        index = (index + unused.sum(x - 1) * factorial[n - 1 - i]) % MOD
        unused.add(x - 1, -1)
    return index

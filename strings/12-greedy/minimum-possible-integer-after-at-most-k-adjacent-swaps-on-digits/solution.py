from collections import deque

def min_integer(num: str, k: int) -> str:
    n = len(num)
    tree = [0] * (n + 1)

    def removed_before(i: int) -> int:
        total = 0
        while i > 0:
            total += tree[i]
            i &= i - 1
        return total

    positions = [deque() for _ in range(10)]
    for i, c in enumerate(num):
        positions[int(c)].append(i)
    result = []
    for _ in range(n):
        for digit in range(10):
            if not positions[digit]:
                continue
            index = positions[digit][0]
            cost = index - removed_before(index)
            if cost <= k:
                k -= cost
                positions[digit].popleft()
                result.append(str(digit))
                i = index + 1
                while i <= n:
                    tree[i] += 1
                    i += i & -i
                break
    return "".join(result)

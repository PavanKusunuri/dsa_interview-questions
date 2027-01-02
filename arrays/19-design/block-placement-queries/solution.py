def get_results(queries: list[list[int]]) -> list[bool]:
    size = 50001
    exists = [False] * (size + 1)
    exists[0] = exists[size] = True
    for q in queries:
        if q[0] == 1:
            exists[q[1]] = True
    left = [i if exists[i] else i - 1 for i in range(size + 1)]
    right = [i if exists[i] else i + 1 for i in range(size + 1)]
    tree = [0] * (size + 2)

    def find(pointer, x):
        while pointer[x] != x:
            pointer[x] = pointer[pointer[x]]
            x = pointer[x]
        return x

    def raise_to(i, value):
        i += 1
        while i <= size + 1:
            tree[i] = max(tree[i], value)
            i += i & -i

    def largest(i):
        i += 1
        best = 0
        while i:
            best = max(best, tree[i])
            i &= i - 1
        return best

    previous = 0
    for p in range(1, size + 1):
        if exists[p]:
            raise_to(p, p - previous)
            previous = p
    result = []
    for q in reversed(queries):
        x = q[1]
        if q[0] == 2:
            p = find(left, x)
            result.append(max(largest(p), x - p) >= q[2])
        else:
            left[x], right[x] = x - 1, x + 1
            after = find(right, x)
            raise_to(after, after - find(left, x))
    return result[::-1]

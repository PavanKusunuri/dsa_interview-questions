def min_reverse_operations(n: int, p: int, banned: list[int], k: int) -> list[int]:
    result = [-1] * n
    result[p] = 0
    following = list(range(n + 2))

    def find(x):
        while following[x] != x:
            following[x] = following[following[x]]
            x = following[x]
        return x

    for b in [*banned, p]:
        following[b] = b + 2
    queue = [p]
    for i in queue:
        low = max(i - k + 1, k - 1 - i)
        high = min(i + k - 1, 2 * n - k - 1 - i)
        j = find(low)
        while j <= high:
            result[j] = result[i] + 1
            queue.append(j)
            following[j] = j + 2
            j = find(j + 2)
    return result

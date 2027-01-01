def longest_common_prefix_neighbours(words: list[str]) -> list[int]:
    def common(a: str, b: str) -> int:
        length = 0
        for x, y in zip(a, b):
            if x != y:
                break
            length += 1
        return length

    n = len(words)
    pair = [common(a, b) for a, b in zip(words, words[1:])]
    before, after = [0] * n, [0] * (n + 1)
    for i in range(1, n):
        before[i] = max(before[i - 1], pair[i - 1])
    for i in range(n - 2, -1, -1):
        after[i] = max(after[i + 1], pair[i])
    result = []
    for i in range(n):
        left = before[i - 1] if i else 0
        joined = common(words[i - 1], words[i + 1]) if 0 < i < n - 1 else 0
        result.append(max(left, after[i + 1], joined))
    return result

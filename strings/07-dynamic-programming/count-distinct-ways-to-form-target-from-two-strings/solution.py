def interleave_characters(word1: str, word2: str, target: str) -> int:
    mod = 10**9 + 7
    m, n = len(word1), len(word2)
    ways = [[1] * (n + 1) for _ in range(m + 1)]
    for letter in target:
        new = [[0] * (n + 1) for _ in range(m + 1)]
        column = [0] * (n + 1)
        for i in range(m + 1):
            row = 0
            for j in range(n + 1):
                if i and word1[i - 1] == letter:
                    column[j] = (column[j] + ways[i - 1][j]) % mod
                if j and word2[j - 1] == letter:
                    row = (row + ways[i][j - 1]) % mod
                new[i][j] = (column[j] + row) % mod
        ways = new

    def only(word: str) -> int:
        count = [1] + [0] * len(target)
        for c in word:
            for k in range(len(target), 0, -1):
                if target[k - 1] == c:
                    count[k] = (count[k] + count[k - 1]) % mod
        return count[-1]

    return (ways[m][n] - only(word1) - only(word2)) % mod

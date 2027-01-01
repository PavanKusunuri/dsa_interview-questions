def get_words_in_longest_subsequence(words: list[str], groups: list[int]) -> list[str]:
    n = len(words)
    length, parent = [1] * n, [-1] * n
    for i in range(n):
        for j in range(i):
            if (groups[i] != groups[j] and length[j] + 1 > length[i] and len(words[i]) == len(words[j])
                    and sum(a != b for a, b in zip(words[i], words[j])) == 1):
                length[i], parent[i] = length[j] + 1, j
    i = max(range(n), key=length.__getitem__)
    chain = []
    while i >= 0:
        chain.append(words[i])
        i = parent[i]
    return chain[::-1]

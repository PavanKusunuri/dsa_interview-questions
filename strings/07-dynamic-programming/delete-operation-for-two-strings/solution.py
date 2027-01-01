def min_delete_steps(word1: str, word2: str) -> int:
    row = [0] * (len(word2) + 1)
    for a in word1:
        diagonal = 0
        for j, b in enumerate(word2, 1):
            above = row[j]
            row[j] = diagonal + 1 if a == b else max(above, row[j - 1])
            diagonal = above
    return len(word1) + len(word2) - 2 * row[-1]

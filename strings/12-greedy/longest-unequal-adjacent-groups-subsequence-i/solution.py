def get_longest_subsequence(words: list[str], groups: list[int]) -> list[str]:
    return [w for i, w in enumerate(words) if i == 0 or groups[i] != groups[i - 1]]

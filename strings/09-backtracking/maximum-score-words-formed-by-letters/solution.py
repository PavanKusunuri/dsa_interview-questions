from collections import Counter

def max_score_words(words: list[str], letters: list[str], score: list[int]) -> int:
    def dfs(i: int, available: Counter) -> int:
        if i == len(words):
            return 0
        best = dfs(i + 1, available)
        need = Counter(words[i])
        if not need - available:
            gain = sum(score[ord(c) - ord("a")] for c in words[i])
            best = max(best, gain + dfs(i + 1, available - need))
        return best
    return dfs(0, Counter(letters))

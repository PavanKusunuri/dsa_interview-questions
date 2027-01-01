from bisect import bisect_right

def num_smaller_by_frequency(queries: list[str], words: list[str]) -> list[int]:
    def score(s: str) -> int:
        return s.count(min(s))

    scores = sorted(map(score, words))
    return [len(scores) - bisect_right(scores, score(q)) for q in queries]

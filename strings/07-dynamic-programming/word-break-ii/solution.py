from functools import lru_cache

def word_break_sentences(s: str, word_dict: list[str]) -> list[str]:
    words = set(word_dict)

    @lru_cache(maxsize=None)
    def solve(i: int) -> list[str]:
        if i == len(s):
            return [""]
        sentences = []
        for end in range(i + 1, len(s) + 1):
            word = s[i:end]
            if word in words:
                sentences += [f"{word} {rest}".rstrip() for rest in solve(end)]
        return sentences

    return solve(0)

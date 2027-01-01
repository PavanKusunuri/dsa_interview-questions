def generate_abbreviations(word: str) -> list[str]:
    result = []

    def backtrack(i: int, current: str, count: int) -> None:
        suffix = str(count) if count else ""
        if i == len(word):
            result.append(current + suffix)
            return
        backtrack(i + 1, current, count + 1)
        backtrack(i + 1, current + suffix + word[i], 0)

    backtrack(0, "", 0)
    return result

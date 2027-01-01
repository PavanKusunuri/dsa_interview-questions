def is_sum_equal(first_word: str, second_word: str, target_word: str) -> bool:
    def value(word: str) -> int:
        return int("".join(str(ord(c) - ord("a")) for c in word))

    return value(first_word) + value(second_word) == value(target_word)

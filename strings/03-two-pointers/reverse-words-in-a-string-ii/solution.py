def reverse_words_in_place(s: list[str]) -> None:
    def flip(i: int, j: int) -> None:
        while i < j:
            s[i], s[j] = s[j], s[i]
            i, j = i + 1, j - 1

    flip(0, len(s) - 1)
    start = 0
    for i in range(len(s) + 1):
        if i == len(s) or s[i] == " ":
            flip(start, i - 1)
            start = i + 1

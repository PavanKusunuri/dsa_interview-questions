def longest_beautiful_substring(word: str) -> int:
    best, start, kinds = 0, 0, 1
    for i in range(1, len(word)):
        if word[i] < word[i - 1]:
            start, kinds = i, 1
        elif word[i] > word[i - 1]:
            kinds += 1
        if kinds == 5:
            best = max(best, i - start + 1)
    return best

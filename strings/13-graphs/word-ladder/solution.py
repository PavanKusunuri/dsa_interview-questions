def ladder_length(begin_word: str, end_word: str, word_list: list[str]) -> int:
    unused = set(word_list)
    if end_word not in unused:
        return 0
    level, steps = [begin_word], 1
    while level:
        following = []
        for word in level:
            if word == end_word:
                return steps
            for i in range(len(word)):
                for c in "abcdefghijklmnopqrstuvwxyz":
                    candidate = word[:i] + c + word[i + 1:]
                    if candidate in unused:
                        unused.remove(candidate)
                        following.append(candidate)
        level, steps = following, steps + 1
    return 0

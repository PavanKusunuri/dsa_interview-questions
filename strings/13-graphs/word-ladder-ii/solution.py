from collections import defaultdict

def find_ladders(begin_word: str, end_word: str, word_list: list[str]) -> list[list[str]]:
    unused = set(word_list) - {begin_word}
    parents = defaultdict(list)
    level = {begin_word}
    while level and end_word not in level:
        following = set()
        for word in level:
            for i in range(len(word)):
                for c in "abcdefghijklmnopqrstuvwxyz":
                    candidate = word[:i] + c + word[i + 1:]
                    if candidate in unused:
                        following.add(candidate)
                        parents[candidate].append(word)
        unused -= following
        level = following

    def build(word: str) -> list[list[str]]:
        if word == begin_word:
            return [[begin_word]]
        return [path + [word] for parent in parents[word] for path in build(parent)]

    return build(end_word) if end_word in level else []

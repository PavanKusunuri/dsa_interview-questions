from collections import defaultdict

def group_strings(strings: list[str]) -> list[list[str]]:
    groups = defaultdict(list)
    for word in strings:
        key = tuple((ord(b) - ord(a)) % 26 for a, b in zip(word, word[1:]))
        groups[key].append(word)
    return list(groups.values())

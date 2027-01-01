from collections import Counter

def valid_substring_count(word1: str, word2: str) -> int:
    need = Counter(word2)
    missing, left, total = len(word2), 0, 0
    for c in word1:
        if need[c] > 0:
            missing -= 1
        need[c] -= 1
        while not missing:
            need[word1[left]] += 1
            if need[word1[left]] > 0:
                missing += 1
            left += 1
        total += left
    return total

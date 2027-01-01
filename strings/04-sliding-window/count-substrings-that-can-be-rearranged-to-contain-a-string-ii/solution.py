def valid_substring_count_large(word1: str, word2: str) -> int:
    need = [0] * 26
    for c in word2:
        need[ord(c) - 97] += 1
    codes = [ord(c) - 97 for c in word1]
    missing, left, total = len(word2), 0, 0
    for c in codes:
        if need[c] > 0:
            missing -= 1
        need[c] -= 1
        while not missing:
            out = codes[left]
            need[out] += 1
            if need[out] > 0:
                missing += 1
            left += 1
        total += left
    return total

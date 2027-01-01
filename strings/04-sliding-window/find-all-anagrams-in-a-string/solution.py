from collections import Counter

def find_anagrams(s: str, p: str) -> list[int]:
    need, missing, result = Counter(p), len(p), []
    for i, c in enumerate(s):
        if need[c] > 0:
            missing -= 1
        need[c] -= 1
        if i >= len(p):
            out = s[i - len(p)]
            need[out] += 1
            if need[out] > 0:
                missing += 1
        if missing == 0:
            result.append(i - len(p) + 1)
    return result

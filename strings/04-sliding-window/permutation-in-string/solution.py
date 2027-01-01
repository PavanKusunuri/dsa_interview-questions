from collections import Counter

def check_inclusion(s1: str, s2: str) -> bool:
    need = Counter(s1)
    missing = len(s1)
    for i, c in enumerate(s2):
        if need[c] > 0:
            missing -= 1
        need[c] -= 1
        if i >= len(s1):
            out = s2[i - len(s1)]
            need[out] += 1
            if need[out] > 0:
                missing += 1
        if missing == 0:
            return True
    return False

def min_window_subsequence(s1: str, s2: str) -> str:
    best, i = "", 0
    while i < len(s1):
        j = 0
        while i < len(s1):
            if s1[i] == s2[j]:
                j += 1
                if j == len(s2):
                    break
            i += 1
        if j < len(s2):
            break
        end = i
        j -= 1
        while j >= 0:
            if s1[i] == s2[j]:
                j -= 1
            i -= 1
        start = i + 1
        if not best or end - start + 1 < len(best):
            best = s1[start:end + 1]
        i = start + 1
    return best

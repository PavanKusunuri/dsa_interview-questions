def find_mismatched_segments(s1: str, s2: str) -> list[list[str]]:
    result, start = [], -1
    for i in range(len(s1) + 1):
        differs = i < len(s1) and s1[i] != s2[i]
        if differs and start < 0:
            start = i
        elif not differs and start >= 0:
            result.append([s1[start:i], s2[start:i]])
            start = -1
    return result

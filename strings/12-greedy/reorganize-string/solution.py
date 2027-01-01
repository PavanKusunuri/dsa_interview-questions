from collections import Counter

def reorganize_string(s: str) -> str:
    ordered = sorted(Counter(s).items(), key=lambda item: (-item[1], item[0]))
    if ordered and ordered[0][1] > (len(s) + 1) // 2:
        return ""
    result, i = [""] * len(s), 0
    for char, count in ordered:
        for _ in range(count):
            result[i] = char
            i += 2
            if i >= len(s):
                i = 1
    return "".join(result)

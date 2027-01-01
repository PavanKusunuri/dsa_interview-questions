from collections import Counter

def sort_string(s: str) -> str:
    count = Counter(s)
    order, result = sorted(count), []
    while len(result) < len(s):
        for sweep in (order, order[::-1]):
            for c in sweep:
                if count[c]:
                    result.append(c)
                    count[c] -= 1
    return "".join(result)

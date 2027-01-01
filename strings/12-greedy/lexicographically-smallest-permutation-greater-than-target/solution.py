from collections import Counter

def lex_greater_permutation(s: str, target: str) -> str:
    left = Counter(s)
    used = 0
    for c in target:
        if not left[c]:
            break
        left[c] -= 1
        used += 1
    for i in range(used, -1, -1):
        if i < used:
            left[target[i]] += 1
        if i < len(target):
            bigger = min((c for c in left if left[c] and c > target[i]), default=None)
            if bigger:
                left[bigger] -= 1
                return target[:i] + bigger + "".join(sorted(left.elements()))
    return ""

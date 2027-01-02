from collections import Counter

def lex_palindromic_permutation(s: str, target: str) -> str:
    count = Counter(s)
    odd = [c for c in count if count[c] % 2]
    if len(odd) > 1:
        return ""
    middle = odd[0] if odd else ""
    left = Counter({c: v // 2 for c, v in count.items()})
    h = len(s) // 2
    used = 0
    while used < h and left[target[used]]:
        left[target[used]] -= 1
        used += 1
    if used == h:
        half = target[:h]
        palindrome = half + middle + half[::-1]
        if palindrome > target:
            return palindrome
    for i in range(used, -1, -1):
        if i < used:
            left[target[i]] += 1
        if i < h:
            bigger = min((c for c in left if left[c] and c > target[i]), default=None)
            if bigger:
                left[bigger] -= 1
                half = target[:i] + bigger + "".join(sorted(left.elements()))
                return half + middle + half[::-1]
    return ""

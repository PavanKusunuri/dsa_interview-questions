from collections import Counter

def generate_palindromes(s: str) -> list[str]:
    count = Counter(s)
    odd = [c for c, n in count.items() if n % 2]
    if len(odd) > 1:
        return []
    middle = odd[0] if odd else ""
    half = {c: n // 2 for c, n in count.items()}
    size, result, path = len(s) // 2, [], []

    def backtrack() -> None:
        if len(path) == size:
            left = "".join(path)
            result.append(left + middle + left[::-1])
            return
        for c in half:
            if half[c]:
                half[c] -= 1
                path.append(c)
                backtrack()
                path.pop()
                half[c] += 1

    backtrack()
    return result

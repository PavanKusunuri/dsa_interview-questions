def string_permutations(s: str) -> list[str]:
    chars, result, path = sorted(s), [], []
    used = [False] * len(chars)

    def backtrack() -> None:
        if len(path) == len(chars):
            result.append("".join(path))
            return
        for i, c in enumerate(chars):
            if used[i] or (i and chars[i - 1] == c and not used[i - 1]):
                continue
            used[i] = True
            path.append(c)
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return result

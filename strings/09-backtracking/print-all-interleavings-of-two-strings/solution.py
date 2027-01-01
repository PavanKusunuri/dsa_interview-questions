def interleavings(a: str, b: str) -> list[str]:
    result: list[str] = []

    def dfs(i: int, j: int, built: str) -> None:
        if i == len(a) and j == len(b):
            result.append(built)
            return
        if i < len(a):
            dfs(i + 1, j, built + a[i])
        if j < len(b):
            dfs(i, j + 1, built + b[j])

    dfs(0, 0, "")
    return result

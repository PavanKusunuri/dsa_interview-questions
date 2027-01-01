def binary_strings_no_11(n: int) -> list[str]:
    result: list[str] = []

    def dfs(built: str) -> None:
        if len(built) == n:
            result.append(built)
            return
        dfs(built + "0")
        if not built.endswith("1"):
            dfs(built + "1")

    dfs("")
    return result

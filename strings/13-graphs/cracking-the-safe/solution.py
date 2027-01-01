def crack_safe(n: int, k: int) -> str:
    seen, result = set(), []

    def dfs(node: str) -> None:
        for digit in map(str, range(k)):
            code = node + digit
            if code not in seen:
                seen.add(code)
                dfs(code[1:])
                result.append(digit)

    start = "0" * (n - 1)
    dfs(start)
    return "".join(result) + start

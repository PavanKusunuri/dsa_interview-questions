def generate_parenthesis(n: int) -> list[str]:
    result = []

    def backtrack(current: str, opens: int, closes: int) -> None:
        if len(current) == 2 * n:
            result.append(current)
            return
        if opens < n:
            backtrack(current + "(", opens + 1, closes)
        if closes < opens:
            backtrack(current + ")", opens, closes + 1)

    backtrack("", 0, 0)
    return result

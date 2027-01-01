def add_operators(num: str, target: int) -> list[str]:
    result = []

    def backtrack(i: int, expression: str, value: int, last: int) -> None:
        if i == len(num):
            if value == target:
                result.append(expression)
            return
        for j in range(i + 1, len(num) + 1):
            text = num[i:j]
            if len(text) > 1 and text[0] == "0":
                break
            n = int(text)
            if i == 0:
                backtrack(j, text, n, n)
            else:
                backtrack(j, f"{expression}+{text}", value + n, n)
                backtrack(j, f"{expression}-{text}", value - n, -n)
                backtrack(j, f"{expression}*{text}", value - last + last * n, last * n)

    backtrack(0, "", 0, 0)
    return result

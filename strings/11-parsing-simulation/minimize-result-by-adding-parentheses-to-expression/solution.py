def minimize_result(expression: str) -> str:
    left, right = expression.split("+")
    best, answer = float("inf"), ""
    for i in range(len(left)):
        for j in range(1, len(right) + 1):
            value = int(left[:i] or 1) * (int(left[i:]) + int(right[:j])) * int(right[j:] or 1)
            if value < best:
                best = value
                answer = f"{left[:i]}({left[i:]}+{right[:j]}){right[j:]}"
    return answer

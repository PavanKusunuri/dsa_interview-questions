def multiply(num1: str, num2: str) -> str:
    result = [0] * (len(num1) + len(num2))
    for i in range(len(num1) - 1, -1, -1):
        for j in range(len(num2) - 1, -1, -1):
            total = int(num1[i]) * int(num2[j]) + result[i + j + 1]
            result[i + j + 1] = total % 10
            result[i + j] += total // 10
    return "".join(map(str, result)).lstrip("0") or "0"

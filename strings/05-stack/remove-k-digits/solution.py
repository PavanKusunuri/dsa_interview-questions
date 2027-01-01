def remove_kdigits(num: str, k: int) -> str:
    stack = []
    for digit in num:
        while k and stack and stack[-1] > digit:
            stack.pop()
            k -= 1
        stack.append(digit)
    return "".join(stack[:len(stack) - k]).lstrip("0") or "0"

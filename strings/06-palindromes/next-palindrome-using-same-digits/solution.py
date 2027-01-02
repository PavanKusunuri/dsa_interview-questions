def next_palindrome(num: str) -> str:
    n = len(num)
    half = list(num[:n // 2])
    i = len(half) - 2
    while i >= 0 and half[i] >= half[i + 1]:
        i -= 1
    if i < 0:
        return ""
    j = len(half) - 1
    while half[j] <= half[i]:
        j -= 1
    half[i], half[j] = half[j], half[i]
    half[i + 1:] = half[:i:-1]
    left = "".join(half)
    return left + num[n // 2:(n + 1) // 2] + left[::-1]

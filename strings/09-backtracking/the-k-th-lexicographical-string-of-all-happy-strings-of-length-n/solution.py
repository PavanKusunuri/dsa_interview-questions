def get_happy_string(n: int, k: int) -> str:
    k -= 1
    if k >= 3 << (n - 1):
        return ""
    result = ""
    for i in range(n):
        block = 1 << (n - i - 1)
        choices = [c for c in "abc" if not result or c != result[-1]]
        index, k = divmod(k, block)
        result += choices[index]
    return result

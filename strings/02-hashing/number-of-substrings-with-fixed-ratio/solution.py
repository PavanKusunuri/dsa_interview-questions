def fixed_ratio(s: str, num1: int, num2: int) -> int:
    seen = {0: 1}
    key = total = 0
    for c in s:
        key += num2 if c == "0" else -num1
        total += seen.get(key, 0)
        seen[key] = seen.get(key, 0) + 1
    return total

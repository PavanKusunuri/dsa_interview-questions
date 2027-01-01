def di_string_match(s: str) -> list[int]:
    low, high, result = 0, len(s), []
    for c in s:
        if c == "I":
            result.append(low)
            low += 1
        else:
            result.append(high)
            high -= 1
    return result + [low]

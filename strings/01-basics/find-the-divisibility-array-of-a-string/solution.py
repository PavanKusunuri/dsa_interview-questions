def divisibility_array(word: str, m: int) -> list[int]:
    remainder, result = 0, []
    for c in word:
        remainder = (remainder * 10 + int(c)) % m
        result.append(int(remainder == 0))
    return result

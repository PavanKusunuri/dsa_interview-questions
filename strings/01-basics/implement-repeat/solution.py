def repeat(s: str, count: int) -> str:
    result, block = "", s
    while count:
        if count & 1:
            result += block
        block += block
        count >>= 1
    return result

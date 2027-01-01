def maximum_xor(s: str, t: str) -> str:
    left = [t.count("0"), t.count("1")]
    result = []
    for c in s:
        bit = int(c)
        use = 1 - bit if left[1 - bit] else bit
        left[use] -= 1
        result.append(str(bit ^ use))
    return "".join(result)

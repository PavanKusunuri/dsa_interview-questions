def str_without3a3b(a: int, b: int) -> str:
    result = []
    while a or b:
        if result[-2:] in (["a", "a"], ["b", "b"]):
            use_a = result[-1] == "b"
        else:
            use_a = a >= b
        result.append("a" if use_a else "b")
        a, b = (a - 1, b) if use_a else (a, b - 1)
    return "".join(result)

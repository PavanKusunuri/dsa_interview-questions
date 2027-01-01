def restore_string(s: str, indices: list[int]) -> str:
    result = [""] * len(s)
    for char, index in zip(s, indices):
        result[index] = char
    return "".join(result)

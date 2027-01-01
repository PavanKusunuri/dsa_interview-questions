def max_depth_after_split(seq: str) -> list[int]:
    depth, result = 0, []
    for c in seq:
        if c == "(":
            depth += 1
        result.append(depth % 2)
        if c == ")":
            depth -= 1
    return result

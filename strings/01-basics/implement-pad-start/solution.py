def pad_start(s: str, length: int, fill: str = " ") -> str:
    missing = length - len(s)
    if missing <= 0 or not fill:
        return s
    return "".join(fill[i % len(fill)] for i in range(missing)) + s

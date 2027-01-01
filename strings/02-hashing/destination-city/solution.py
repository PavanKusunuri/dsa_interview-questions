def dest_city(paths: list[list[str]]) -> str:
    sources = {a for a, _ in paths}
    return next(b for _, b in paths if b not in sources)

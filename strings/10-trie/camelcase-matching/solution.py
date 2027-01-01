def camel_match(queries: list[str], pattern: str) -> list[bool]:
    def matches(query: str) -> bool:
        i = 0
        for c in query:
            if i < len(pattern) and c == pattern[i]:
                i += 1
            elif c.isupper():
                return False
        return i == len(pattern)

    return [matches(q) for q in queries]

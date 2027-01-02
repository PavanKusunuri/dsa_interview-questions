def transform_str(s: str, strs: list[str]) -> list[bool]:
    total = s.count("1")

    def reachable(pattern: str) -> bool:
        marks = pattern.count("?")
        need = total - pattern.count("1")
        if not 0 <= need <= marks:
            return False
        skip = marks - need
        balance = 0
        for a, c in zip(s, pattern):
            if c == "?":
                c = "0" if skip else "1"
                skip -= skip > 0
            balance += (a == "1") - (c == "1")
            if balance < 0:
                return False
        return True

    return [reachable(pattern) for pattern in strs]

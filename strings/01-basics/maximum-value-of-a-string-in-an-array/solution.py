def maximum_value(strs: list[str]) -> int:
    return max(int(s) if s.isdigit() else len(s) for s in strs)

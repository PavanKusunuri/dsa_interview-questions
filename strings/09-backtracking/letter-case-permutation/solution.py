def letter_case_permutation(s: str) -> list[str]:
    result = [""]
    for c in s:
        options = {c.lower(), c.upper()}
        result = [prefix + x for prefix in result for x in options]
    return result

def letter_combinations(digits: str) -> list[str]:
    if not digits:
        return []
    keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl",
            "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
    result = [""]
    for digit in digits:
        result = [prefix + c for prefix in result for c in keys[digit]]
    return result

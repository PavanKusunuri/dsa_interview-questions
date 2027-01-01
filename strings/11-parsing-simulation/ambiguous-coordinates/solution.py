def ambiguous_coordinates(s: str) -> list[str]:
    def numbers(digits: str) -> list[str]:
        result = []
        for i in range(1, len(digits) + 1):
            whole, fraction = digits[:i], digits[i:]
            if (len(whole) > 1 and whole[0] == "0") or fraction.endswith("0"):
                continue
            result.append(whole + ("." + fraction if fraction else ""))
        return result

    inner = s[1:-1]
    return [f"({x}, {y})" for i in range(1, len(inner))
            for x in numbers(inner[:i]) for y in numbers(inner[i:])]

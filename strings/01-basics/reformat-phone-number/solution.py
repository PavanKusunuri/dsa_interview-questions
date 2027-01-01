def reformat_number(number: str) -> str:
    digits = "".join(c for c in number if c.isdigit())
    groups = []
    while len(digits) > 4:
        groups.append(digits[:3])
        digits = digits[3:]
    groups += [digits[:2], digits[2:]] if len(digits) == 4 else [digits]
    return "-".join(groups)

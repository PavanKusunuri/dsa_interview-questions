def fraction_to_decimal(numerator: int, denominator: int) -> str:
    sign = "-" if numerator * denominator < 0 else ""
    numerator, denominator = abs(numerator), abs(denominator)
    whole, remainder = divmod(numerator, denominator)
    if not remainder:
        return f"{sign}{whole}"
    digits, seen = [], {}
    while remainder and remainder not in seen:
        seen[remainder] = len(digits)
        digit, remainder = divmod(remainder * 10, denominator)
        digits.append(str(digit))
    if remainder:
        digits.insert(seen[remainder], "(")
        digits.append(")")
    return f"{sign}{whole}.{''.join(digits)}"

def sum_numbers(s: str) -> int:
    total = number = 0
    for c in s:
        if "0" <= c <= "9":
            number = number * 10 + int(c)
        else:
            total, number = total + number, 0
    return total + number

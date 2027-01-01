def convert_to_base7(num: int) -> str:
    sign, num = "-" if num < 0 else "", abs(num)
    digits = ""
    while True:
        num, remainder = divmod(num, 7)
        digits = str(remainder) + digits
        if not num:
            return sign + digits

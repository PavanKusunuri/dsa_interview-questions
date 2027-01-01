def convert_to_title(column_number: int) -> str:
    result = []
    while column_number:
        column_number, digit = divmod(column_number - 1, 26)
        result.append(chr(ord("A") + digit))
    return "".join(reversed(result))

def title_to_number(column_title: str) -> int:
    number = 0
    for c in column_title:
        number = number * 26 + ord(c) - ord("A") + 1
    return number

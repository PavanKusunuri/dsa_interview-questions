def convert_date_to_binary(date: str) -> str:
    return "-".join(format(int(part), "b") for part in date.split("-"))

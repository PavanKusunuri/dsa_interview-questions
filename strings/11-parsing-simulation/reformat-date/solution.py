def reformat_date(date: str) -> str:
    months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()
    day, month, year = date.split()
    return f"{year}-{months.index(month) + 1:02}-{int(day[:-2]):02}"

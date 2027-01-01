from datetime import date

def days_between_dates(date1: str, date2: str) -> int:
    return abs((date.fromisoformat(date1) - date.fromisoformat(date2)).days)

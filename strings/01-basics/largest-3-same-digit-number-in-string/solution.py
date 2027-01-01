def largest_good_integer(num: str) -> str:
    return next((d * 3 for d in "9876543210" if d * 3 in num), "")

def maximum_odd_binary_number(s: str) -> str:
    ones = s.count("1")
    return "1" * (ones - 1) + "0" * (len(s) - ones) + "1"

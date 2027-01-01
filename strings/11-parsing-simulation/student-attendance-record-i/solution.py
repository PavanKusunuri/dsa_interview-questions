def check_record(s: str) -> bool:
    return s.count("A") < 2 and "LLL" not in s

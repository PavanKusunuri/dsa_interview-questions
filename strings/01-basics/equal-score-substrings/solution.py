def score_balance(s: str) -> bool:
    total = sum(ord(c) - 96 for c in s)
    running = 0
    for c in s:
        running += ord(c) - 96
        if running * 2 == total:
            return True
    return False

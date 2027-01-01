def can_be_valid(s: str, locked: str) -> bool:
    if len(s) % 2:
        return False
    low = high = 0
    for c, lock in zip(s, locked):
        low += 1 if c == "(" and lock == "1" else -1
        high += -1 if c == ")" and lock == "1" else 1
        if high < 0:
            return False
        low = max(low, low % 2)
    return low == 0

def count_valid_prefixes(s: str) -> int:
    balance = total = 0
    for c in s:
        balance += 1 if c == "1" else -1
        total += abs(balance) <= 1
    return total

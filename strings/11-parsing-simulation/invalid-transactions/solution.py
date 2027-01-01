from collections import defaultdict

def invalid_transactions(transactions: list[str]) -> list[str]:
    parsed = [t.split(",") for t in transactions]
    by_name = defaultdict(list)
    for name, time, _, city in parsed:
        by_name[name].append((int(time), city))
    return [raw for raw, (name, time, amount, city) in zip(transactions, parsed)
            if int(amount) > 1000
            or any(c != city and abs(t - int(time)) <= 60 for t, c in by_name[name])]

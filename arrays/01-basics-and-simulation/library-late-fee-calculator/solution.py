def late_fee(daysLate):
    return sum(1 if d == 1 else 2 * d if d <= 5 else 3 * d for d in daysLate)

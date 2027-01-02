def calculate_tax(brackets: list[list[int]], income: int) -> float:
    tax = previous = 0
    for upper, percent in brackets:
        if income > previous:
            tax += (min(income, upper) - previous) * percent
        previous = upper
    return tax / 100

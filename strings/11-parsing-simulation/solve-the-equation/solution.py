import re

def solve_equation(equation: str) -> str:
    def parse(side: str) -> tuple[int, int]:
        coefficient = constant = 0
        for sign, digits, x in re.findall(r"([+-]?)(\d*)(x?)", side):
            if not digits and not x:
                continue
            value = (-1 if sign == "-" else 1) * int(digits or 1)
            if x:
                coefficient += value
            else:
                constant += value
        return coefficient, constant

    left, right = equation.split("=")
    (a, b), (c, d) = parse(left), parse(right)
    coefficient, constant = a - c, d - b
    if coefficient == 0:
        return "Infinite solutions" if constant == 0 else "No solution"
    return f"x={constant // coefficient}"

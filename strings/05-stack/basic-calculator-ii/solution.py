def calculate_ii(s: str) -> int:
    stack, number, operator = [], 0, "+"
    for i, c in enumerate(s):
        if c.isdigit():
            number = number * 10 + int(c)
        if c in "+-*/" or i == len(s) - 1:
            if operator == "+":
                stack.append(number)
            elif operator == "-":
                stack.append(-number)
            elif operator == "*":
                stack.append(stack.pop() * number)
            else:
                stack.append(int(stack.pop() / number))
            number, operator = 0, c
    return sum(stack)

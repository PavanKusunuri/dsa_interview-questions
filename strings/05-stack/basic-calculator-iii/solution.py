def calculate_iii(s: str) -> int:
    chars = iter(s.replace(" ", "") + "+")

    def evaluate() -> int:
        stack, number, operator = [], 0, "+"
        for c in chars:
            if c.isdigit():
                number = number * 10 + int(c)
            elif c == "(":
                number = evaluate()
            else:
                if operator == "+":
                    stack.append(number)
                elif operator == "-":
                    stack.append(-number)
                elif operator == "*":
                    stack.append(stack.pop() * number)
                else:
                    stack.append(int(stack.pop() / number))
                if c == ")":
                    break
                number, operator = 0, c
        return sum(stack)

    return evaluate()

def max_weight(pizzas: list[int]) -> int:
    s = sorted(pizzas, reverse=True)
    days = len(s) // 4
    odd = (days + 1) // 2
    total = sum(s[:odd])
    i = odd + 1
    for _ in range(days - odd):
        total += s[i]
        i += 2
    return total

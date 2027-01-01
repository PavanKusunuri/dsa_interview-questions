from collections import Counter, defaultdict

def display_table(orders: list[list[str]]) -> list[list[str]]:
    tables, foods = defaultdict(Counter), set()
    for _, table, food in orders:
        tables[int(table)][food] += 1
        foods.add(food)
    names = sorted(foods)
    return [["Table", *names]] + [[str(t), *(str(tables[t][f]) for f in names)] for t in sorted(tables)]

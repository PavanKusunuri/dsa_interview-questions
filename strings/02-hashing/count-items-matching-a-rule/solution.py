def count_matches(items: list[list[str]], rule_key: str, rule_value: str) -> int:
    column = {"type": 0, "color": 1, "name": 2}[rule_key]
    return sum(item[column] == rule_value for item in items)

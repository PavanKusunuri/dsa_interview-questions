import re

def evaluate(s: str, knowledge: list[list[str]]) -> str:
    values = dict(knowledge)
    return re.sub(r"\((\w+)\)", lambda m: values.get(m[1], "?"), s)

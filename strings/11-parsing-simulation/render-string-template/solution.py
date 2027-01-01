import re

def render(template: str, values: dict) -> str:
    return re.sub(r"\{\{\s*(\w+)\s*\}\}",
                  lambda m: str(values[m[1]]) if m[1] in values else m[0], template)

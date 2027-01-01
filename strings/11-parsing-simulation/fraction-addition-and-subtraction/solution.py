import re
from math import gcd

def fraction_addition(expression: str) -> str:
    top, bottom = 0, 1
    for a, b in re.findall(r"([+-]?\d+)/(\d+)", expression):
        top, bottom = top * int(b) + int(a) * bottom, bottom * int(b)
        common = gcd(top, bottom)
        top, bottom = top // common, bottom // common
    return f"{top}/{bottom}"

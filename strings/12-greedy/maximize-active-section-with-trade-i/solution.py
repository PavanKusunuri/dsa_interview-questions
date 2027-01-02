import re

def max_active_sections_after_trade(s: str) -> int:
    zeros = [len(block) for block in re.findall(r"0+", s)]
    gain = max((a + b for a, b in zip(zeros, zeros[1:])), default=0)
    return s.count("1") + gain

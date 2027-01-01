import re

def validate_coupons(code: list[str], business_line: list[str], is_active: list[bool]) -> list[str]:
    rank = {"electronics": 0, "grocery": 1, "pharmacy": 2, "restaurant": 3}
    valid = [(rank[line], c) for c, line, active in zip(code, business_line, is_active)
             if active and line in rank and re.fullmatch(r"[A-Za-z0-9_]+", c)]
    return [c for _, c in sorted(valid)]

def subtract_strings(a: str, b: str) -> str:
    sign = ""
    if (len(a), a) < (len(b), b):
        a, b, sign = b, a, "-"
    b = b.zfill(len(a))
    borrow, out = 0, []
    for x, y in zip(reversed(a), reversed(b)):
        d = int(x) - int(y) - borrow
        borrow = d < 0
        out.append(str(d % 10))
    return sign + ("".join(reversed(out)).lstrip("0") or "0")

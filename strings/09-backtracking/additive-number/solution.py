def is_additive_number(num: str) -> bool:
    n = len(num)
    for i in range(1, n):
        for j in range(i + 1, n):
            a, b = num[:i], num[i:j]
            if (len(a) > 1 and a[0] == "0") or (len(b) > 1 and b[0] == "0"):
                continue
            x, y, k = int(a), int(b), j
            while k < n:
                x, y = y, x + y
                if not num.startswith(str(y), k):
                    break
                k += len(str(y))
            if k == n:
                return True
    return False

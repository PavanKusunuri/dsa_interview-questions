def ip_to_cidr(ip: str, n: int) -> list[str]:
    x = 0
    for part in ip.split("."):
        x = x * 256 + int(part)
    result = []
    while n:
        size, bits = 1, 0
        while size * 2 <= n and x % (size * 2) == 0:
            size, bits = size * 2, bits + 1
        address = ".".join(str(x >> shift & 255) for shift in (24, 16, 8, 0))
        result.append(f"{address}/{32 - bits}")
        x, n = x + size, n - size
    return result

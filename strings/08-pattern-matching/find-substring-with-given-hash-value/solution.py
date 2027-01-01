def sub_str_hash(s: str, power: int, modulo: int, k: int, hash_value: int) -> str:
    top = pow(power, k, modulo)
    current, start = 0, 0
    for i in range(len(s) - 1, -1, -1):
        current = (current * power + ord(s[i]) - 96) % modulo
        if i + k < len(s):
            current = (current - (ord(s[i + k]) - 96) * top) % modulo
        if i + k <= len(s) and current == hash_value:
            start = i
    return s[start:start + k]

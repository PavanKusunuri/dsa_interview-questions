def valid_utf8(data: list[int]) -> bool:
    pending = 0
    for byte in data:
        byte &= 0xFF
        if pending:
            if byte >> 6 != 0b10:
                return False
            pending -= 1
        elif byte >> 5 == 0b110:
            pending = 1
        elif byte >> 4 == 0b1110:
            pending = 2
        elif byte >> 3 == 0b11110:
            pending = 3
        elif byte >> 7:
            return False
    return pending == 0

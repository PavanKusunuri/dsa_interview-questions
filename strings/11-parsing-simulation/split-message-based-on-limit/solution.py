def split_message(message: str, limit: int) -> list[str]:
    n, digits = len(message), 0
    for parts in range(1, n + 1):
        digits += len(str(parts))
        tag = len(str(parts))
        if 3 + 2 * tag >= limit:
            break
        room = limit * parts - (digits + parts * (3 + tag))
        if room >= n:
            result, at = [], 0
            for i in range(1, parts + 1):
                suffix = f"<{i}/{parts}>"
                take = limit - len(suffix)
                result.append(message[at:at + take] + suffix)
                at += take
            return result
    return []

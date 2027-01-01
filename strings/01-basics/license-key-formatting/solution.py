def license_key_formatting(s: str, k: int) -> str:
    chars = s.replace("-", "").upper()
    first = len(chars) % k or k
    groups = [chars[:first]] + [chars[i:i + k] for i in range(first, len(chars), k)]
    return "-".join(groups)

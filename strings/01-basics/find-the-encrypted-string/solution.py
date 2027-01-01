def get_encrypted_string(s: str, k: int) -> str:
    k %= len(s)
    return s[k:] + s[:k]

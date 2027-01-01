def is_possible_to_rearrange(s: str, t: str, k: int) -> bool:
    size = len(s) // k
    return (sorted(s[i:i + size] for i in range(0, len(s), size))
            == sorted(t[i:i + size] for i in range(0, len(t), size)))

def get_strongest(arr: list[int], k: int) -> list[int]:
    s = sorted(arr)
    centre = s[(len(s) - 1) // 2]
    return sorted(s, key=lambda x: (abs(x - centre), x), reverse=True)[:k]

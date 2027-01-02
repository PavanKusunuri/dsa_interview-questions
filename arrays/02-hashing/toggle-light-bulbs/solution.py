from collections import Counter

def toggle_light_bulbs(bulbs: list[int]) -> list[int]:
    return sorted(b for b, c in Counter(bulbs).items() if c % 2)

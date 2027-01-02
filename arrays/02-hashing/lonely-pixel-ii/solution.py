from collections import Counter

def find_black_pixel(picture, target):
    patterns = Counter("".join(row) for row in picture)
    columns = [col.count("B") for col in zip(*picture)]
    total = 0
    for pattern, times in patterns.items():
        if times == target and pattern.count("B") == target:
            total += sum(target for c, v in enumerate(pattern) if v == "B" and columns[c] == target)
    return total

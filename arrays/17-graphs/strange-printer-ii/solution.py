from collections import Counter

def is_printable(target_grid: list[list[int]]) -> bool:
    box = {}
    for r, row in enumerate(target_grid):
        for c, colour in enumerate(row):
            top, left, bottom, right = box.get(colour, (r, c, r, c))
            box[colour] = (min(top, r), min(left, c), max(bottom, r), max(right, c))
    after = {a: {target_grid[r][c] for r in range(t, b + 1) for c in range(l, right + 1)} - {a}
             for a, (t, l, b, right) in box.items()}
    waiting = Counter(b for others in after.values() for b in others)
    ready = [a for a in box if not waiting[a]]
    for a in ready:
        for b in after[a]:
            waiting[b] -= 1
            if not waiting[b]:
                ready.append(b)
    return len(ready) == len(box)

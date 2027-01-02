from collections import Counter

def find_winners(matches: list[list[int]]) -> list[list[int]]:
    losses = Counter()
    for winner, loser in matches:
        losses[winner] += 0
        losses[loser] += 1
    return [sorted(p for p, c in losses.items() if c == wanted) for wanted in (0, 1)]

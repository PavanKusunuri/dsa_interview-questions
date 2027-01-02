from collections import Counter

def best_hand(ranks: list[int], suits: list[str]) -> str:
    if len(set(suits)) == 1:
        return "Flush"
    most = max(Counter(ranks).values())
    return "Three of a Kind" if most >= 3 else "Pair" if most == 2 else "High Card"

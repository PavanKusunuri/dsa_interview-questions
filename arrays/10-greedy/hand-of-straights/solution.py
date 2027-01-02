from collections import Counter

def is_n_straight_hand(hand: list[int], group_size: int) -> bool:
    count = Counter(hand)
    for card in sorted(count):
        need = count[card]
        if need:
            for value in range(card, card + group_size):
                if count[value] < need:
                    return False
                count[value] -= need
    return True

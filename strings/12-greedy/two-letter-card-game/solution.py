def two_letter_card_score(deck: list[str], x: str) -> int:
    first: dict[str, int] = {}
    second: dict[str, int] = {}
    both = 0
    for a, b in deck:
        if a == x and b == x:
            both += 1
        elif a == x:
            first[b] = first.get(b, 0) + 1
        elif b == x:
            second[a] = second.get(a, 0) + 1

    def pairs(group: dict, extra: int) -> int:
        total = sum(group.values()) + extra
        return min(total // 2, total - max(max(group.values(), default=0), extra))

    return max(pairs(first, k) + pairs(second, both - k) for k in range(both + 1))

def shift_distance(s: str, t: str, next_cost: list[int], previous_cost: list[int]) -> int:
    def cost(a: int, b: int, table: list[int], step: int) -> int:
        total = 0
        while a != b:
            total += table[a]
            a = (a + step) % 26
        return total

    return sum(min(cost(ord(a) - 97, ord(b) - 97, next_cost, 1),
                   cost(ord(a) - 97, ord(b) - 97, previous_cost, -1)) for a, b in zip(s, t))

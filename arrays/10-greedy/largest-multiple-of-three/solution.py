def largest_multiple_of_three(digits: list[int]) -> str:
    s = sorted(digits, reverse=True)
    remainder = sum(s) % 3

    def drop(r, how_many):
        indices = [i for i in range(len(s) - 1, -1, -1) if s[i] % 3 == r][:how_many]
        if len(indices) < how_many:
            return False
        for i in indices:
            del s[i]
        return True

    if remainder and not drop(remainder, 1):
        drop(3 - remainder, 2)
    if s and s[0] == 0:
        return "0"
    return "".join(map(str, s))

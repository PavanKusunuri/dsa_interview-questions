def num_teams(rating: list[int]) -> int:
    total = 0
    for j, x in enumerate(rating):
        left_less = sum(v < x for v in rating[:j])
        right_less = sum(v < x for v in rating[j + 1:])
        left_more = j - left_less
        right_more = len(rating) - j - 1 - right_less
        total += left_less * right_more + left_more * right_less
    return total

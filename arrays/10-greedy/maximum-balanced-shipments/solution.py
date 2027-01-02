def max_balanced_shipments(weight: list[int]) -> int:
    count = top = 0
    for w in weight:
        if w < top:
            count += 1
            top = 0
        else:
            top = w
    return count

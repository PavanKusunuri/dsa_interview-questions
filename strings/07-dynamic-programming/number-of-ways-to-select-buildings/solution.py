def number_of_ways_select(s: str) -> int:
    zero = one = zero_one = one_zero = total = 0
    for c in s:
        if c == "0":
            total += zero_one
            one_zero += one
            zero += 1
        else:
            total += one_zero
            zero_one += zero
            one += 1
    return total

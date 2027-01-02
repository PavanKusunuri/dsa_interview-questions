def minimize_the_difference(mat: list[list[int]], target: int) -> int:
    reach = 1
    for row in mat:
        following = 0
        for v in set(row):
            following |= reach << v
        reach = following
    return min(abs(s - target) for s in range(reach.bit_length()) if reach >> s & 1)

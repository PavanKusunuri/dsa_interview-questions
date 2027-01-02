def triplet_count(a, b, c):
    ways = [1, 0]
    for array in (a, b, c):
        odd = sum(bin(x).count("1") % 2 for x in array)
        even = len(array) - odd
        ways = [ways[0] * even + ways[1] * odd, ways[0] * odd + ways[1] * even]
    return ways[0]

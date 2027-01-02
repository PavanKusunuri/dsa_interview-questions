from itertools import accumulate

def decode(encoded: list[int]) -> list[int]:
    first = 0
    for i in range(1, len(encoded) + 2):
        first ^= i
    for x in encoded[1::2]:
        first ^= x
    return list(accumulate(encoded, lambda a, b: a ^ b, initial=first))

def max_weight(weights, w1, w2):
    keep = (1 << (w2 + 1)) - 1
    reach = [1] + [0] * w1
    for x in weights:
        for a in range(w1, -1, -1):
            reach[a] |= reach[a] << x & keep
            if a >= x:
                reach[a] |= reach[a - x]
    return max(a + bits.bit_length() - 1 for a, bits in enumerate(reach) if bits)

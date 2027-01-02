def multiply(poly1, poly2):
    width, half = 8, 1 << 62
    length = len(poly1) + len(poly2) - 1

    def pack(coefficients):
        positive = b"".join(max(c, 0).to_bytes(width, "little") for c in coefficients)
        negative = b"".join(max(-c, 0).to_bytes(width, "little") for c in coefficients)
        return int.from_bytes(positive, "little") - int.from_bytes(negative, "little")

    # adding `half` to every slot makes each one non-negative, so it can be read back
    offset = int.from_bytes(half.to_bytes(width, "little") * length, "little")
    packed = (pack(poly1) * pack(poly2) + offset).to_bytes(width * length, "little")
    return [int.from_bytes(packed[i:i + width], "little") - half for i in range(0, width * length, width)]

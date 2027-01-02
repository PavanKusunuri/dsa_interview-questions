from collections import Counter

def rearrange_barcodes(barcodes: list[int]) -> list[int]:
    count = Counter(barcodes)
    ordered = sorted(barcodes, key=lambda x: (-count[x], x))
    result = [0] * len(barcodes)
    half = (len(barcodes) + 1) // 2
    result[::2], result[1::2] = ordered[:half], ordered[half:]
    return result

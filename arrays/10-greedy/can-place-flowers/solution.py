def can_place_flowers(flowerbed: list[int], n: int) -> bool:
    bed = [0, *flowerbed, 0]
    for i in range(1, len(bed) - 1):
        if not (bed[i - 1] or bed[i] or bed[i + 1]):
            bed[i] = 1
            n -= 1
    return n <= 0

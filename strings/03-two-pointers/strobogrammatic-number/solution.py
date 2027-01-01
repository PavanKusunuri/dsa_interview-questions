def is_strobogrammatic(num: str) -> bool:
    rotate = {"0": "0", "1": "1", "8": "8", "6": "9", "9": "6"}
    left, right = 0, len(num) - 1
    while left <= right:
        if rotate.get(num[left]) != num[right]:
            return False
        left += 1
        right -= 1
    return True

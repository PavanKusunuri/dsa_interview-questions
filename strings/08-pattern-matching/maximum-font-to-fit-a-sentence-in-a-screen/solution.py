def max_font(text: str, w: int, h: int, fonts: list[int], widths: list[int], heights: list[int]) -> int:
    low, high = 0, len(fonts)
    while low < high:
        mid = (low + high) // 2
        if heights[mid] <= h and sum(widths[mid] for _ in text) <= w:
            low = mid + 1
        else:
            high = mid
    return fonts[low - 1] if low else -1

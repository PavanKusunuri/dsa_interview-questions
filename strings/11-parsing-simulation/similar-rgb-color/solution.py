def similar_rgb(color: str) -> str:
    result = "#"
    for i in (1, 3, 5):
        value = int(color[i:i + 2], 16)
        result += format((value + 8) // 17 * 17, "02x")
    return result

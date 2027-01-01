def decode_ciphertext(encoded_text: str, rows: int) -> str:
    cols = len(encoded_text) // rows
    result = []
    for start in range(cols):
        for r in range(min(rows, cols - start)):
            result.append(encoded_text[r * cols + start + r])
    return "".join(result).rstrip()

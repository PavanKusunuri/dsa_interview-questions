def words_typing(sentence: list[str], rows: int, cols: int) -> int:
    text = " ".join(sentence) + " "
    n, position = len(text), 0
    for _ in range(rows):
        position += cols
        if text[position % n] == " ":
            position += 1
        else:
            while position > 0 and text[(position - 1) % n] != " ":
                position -= 1
    return position // n

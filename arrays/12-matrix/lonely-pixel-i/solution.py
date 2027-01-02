def find_lonely_pixel(picture):
    rows = [row.count("B") for row in picture]
    cols = [col.count("B") for col in zip(*picture)]
    return sum(v == "B" and rows[r] == 1 and cols[c] == 1
               for r, row in enumerate(picture) for c, v in enumerate(row))

def find_rle_array(encoded1, encoded2):
    result = []
    j = 0
    remaining = encoded2[0][1]
    for value, times in encoded1:
        while times:
            step = min(times, remaining)
            product_value = value * encoded2[j][0]
            if result and result[-1][0] == product_value:
                result[-1][1] += step
            else:
                result.append([product_value, step])
            times -= step
            remaining -= step
            if not remaining and j + 1 < len(encoded2):
                j += 1
                remaining = encoded2[j][1]
    return result

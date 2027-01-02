def add_to_array_form(num: list[int], k: int) -> list[int]:
    result = []
    i = len(num) - 1
    while i >= 0 or k:
        if i >= 0:
            k += num[i]
            i -= 1
        k, digit = divmod(k, 10)
        result.append(digit)
    return result[::-1]

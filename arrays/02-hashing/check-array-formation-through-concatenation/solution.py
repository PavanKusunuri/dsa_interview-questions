def can_form_array(arr: list[int], pieces: list[list[int]]) -> bool:
    first = {p[0]: p for p in pieces}
    built = []
    for x in arr:
        built += first.get(x, [])
    return built == arr

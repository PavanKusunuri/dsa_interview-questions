def find_restaurant(list1: list[str], list2: list[str]) -> list[str]:
    index = {name: i for i, name in enumerate(list1)}
    best, result = float("inf"), []
    for j, name in enumerate(list2):
        if name in index:
            total = index[name] + j
            if total < best:
                best, result = total, [name]
            elif total == best:
                result.append(name)
    return result

def get_folder_names(names: list[str]) -> list[str]:
    next_suffix: dict[str, int] = {}
    result = []
    for name in names:
        candidate = name
        k = next_suffix.get(name, 1)
        while candidate in next_suffix:
            candidate = f"{name}({k})"
            k += 1
        next_suffix[name] = k
        next_suffix.setdefault(candidate, 1)
        result.append(candidate)
    return result

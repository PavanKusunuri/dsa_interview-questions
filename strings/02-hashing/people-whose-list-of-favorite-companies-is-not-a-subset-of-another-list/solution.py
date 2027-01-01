def people_indexes(favorite_companies: list[list[str]]) -> list[int]:
    sets = [set(x) for x in favorite_companies]
    return [i for i, a in enumerate(sets) if not any(i != j and a <= b for j, b in enumerate(sets))]

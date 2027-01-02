def build_array(target: list[int], n: int) -> list[str]:
    operations, current = [], 1
    for value in target:
        operations += ["Push", "Pop"] * (value - current) + ["Push"]
        current = value + 1
    return operations

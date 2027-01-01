def min_deletion_size(strs: list[str]) -> int:
    return sum(list(column) != sorted(column) for column in zip(*strs))

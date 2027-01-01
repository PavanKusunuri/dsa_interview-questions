def min_deletion_size_ii(strs: list[str]) -> int:
    settled = [False] * (len(strs) - 1)
    deleted = 0
    for column in zip(*strs):
        if any(not done and column[i] > column[i + 1] for i, done in enumerate(settled)):
            deleted += 1
        else:
            settled = [done or column[i] < column[i + 1] for i, done in enumerate(settled)]
    return deleted

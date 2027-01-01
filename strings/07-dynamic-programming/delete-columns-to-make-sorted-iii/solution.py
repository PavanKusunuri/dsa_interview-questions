def min_deletion_size_iii(strs: list[str]) -> int:
    width = len(strs[0])
    longest = [1] * width
    for j in range(width):
        for i in range(j):
            if all(row[i] <= row[j] for row in strs):
                longest[j] = max(longest[j], longest[i] + 1)
    return width - max(longest)

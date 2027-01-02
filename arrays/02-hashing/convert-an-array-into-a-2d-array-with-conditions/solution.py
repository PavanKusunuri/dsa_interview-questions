from collections import Counter

def find_matrix(nums: list[int]) -> list[list[int]]:
    rows, seen = [], Counter()
    for x in nums:
        if seen[x] == len(rows):
            rows.append([])
        rows[seen[x]].append(x)
        seen[x] += 1
    return rows

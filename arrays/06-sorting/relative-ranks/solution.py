def find_relative_ranks(score: list[int]) -> list[str]:
    medals = ["Gold Medal", "Silver Medal", "Bronze Medal"]
    result = [""] * len(score)
    for place, i in enumerate(sorted(range(len(score)), key=lambda i: -score[i])):
        result[i] = medals[place] if place < 3 else str(place + 1)
    return result

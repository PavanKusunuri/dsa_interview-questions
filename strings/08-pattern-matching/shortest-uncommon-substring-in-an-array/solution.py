def shortest_substrings(arr: list[str]) -> list[str]:
    result = []
    for i, word in enumerate(arr):
        found = ""
        for size in range(1, len(word) + 1):
            parts = sorted({word[s:s + size] for s in range(len(word) - size + 1)})
            found = next((p for p in parts if all(p not in other for j, other in enumerate(arr) if j != i)), "")
            if found:
                break
        result.append(found)
    return result

def find_the_prefix_common_array(A: list[int], B: list[int]) -> list[int]:
    seen, common, result = set(), 0, []
    for pair in zip(A, B):
        for x in pair:
            if x in seen:
                common += 1
            seen.add(x)
        result.append(common)
    return result

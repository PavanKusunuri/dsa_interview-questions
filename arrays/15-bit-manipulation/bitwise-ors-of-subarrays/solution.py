def subarray_bitwise_o_rs(arr: list[int]) -> int:
    seen, ending = set(), set()
    for x in arr:
        ending = {x | v for v in ending} | {x}
        seen |= ending
    return len(seen)

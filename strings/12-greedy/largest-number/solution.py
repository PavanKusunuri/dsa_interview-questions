from functools import cmp_to_key

def largest_number(nums: list[int]) -> str:
    def order(a: str, b: str) -> int:
        return -1 if a + b > b + a else 1 if a + b < b + a else 0

    result = "".join(sorted(map(str, nums), key=cmp_to_key(order)))
    return "0" if result[0] == "0" else result

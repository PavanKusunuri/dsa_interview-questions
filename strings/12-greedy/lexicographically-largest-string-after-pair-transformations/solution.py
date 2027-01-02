def largest_string(nums: list[int]) -> list[str]:
    def build(x: int) -> str:
        letters = "".join(chr(97 + bit) for bit in range(24, -1, -1) if x >> bit & 1)
        return "z" * (x >> 25) + letters

    return [build(x) for x in nums]

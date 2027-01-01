def find_different_binary_string(nums: list[str]) -> str:
    return "".join("1" if s[i] == "0" else "0" for i, s in enumerate(nums))

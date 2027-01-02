def optimal_division(nums: list[int]) -> str:
    parts = list(map(str, nums))
    if len(parts) < 3:
        return "/".join(parts)
    return parts[0] + "/(" + "/".join(parts[1:]) + ")"

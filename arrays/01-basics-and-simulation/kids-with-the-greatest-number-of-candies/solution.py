def kids_with_candies(candies: list[int], extra_candies: int) -> list[bool]:
    top = max(candies)
    return [c + extra_candies >= top for c in candies]

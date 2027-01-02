def get_last_moment(n: int, left: list[int], right: list[int]) -> int:
    return max(max(left, default=0), n - min(right, default=n))

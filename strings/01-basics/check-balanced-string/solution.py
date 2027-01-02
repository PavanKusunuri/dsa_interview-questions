def is_balanced(num: str) -> bool:
    return sum(map(int, num[::2])) == sum(map(int, num[1::2]))

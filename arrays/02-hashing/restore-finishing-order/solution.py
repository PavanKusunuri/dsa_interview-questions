def recover_order(order: list[int], friends: list[int]) -> list[int]:
    mine = set(friends)
    return [x for x in order if x in mine]

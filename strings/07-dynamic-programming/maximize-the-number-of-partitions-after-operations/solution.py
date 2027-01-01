def max_partitions_after_operations(s: str, k: int) -> int:
    states = {(0, False): 1}
    for c in s:
        bit = 1 << (ord(c) - 97)
        new: dict[tuple, int] = {}
        for (mask, used), parts in states.items():
            options = [(bit, used)]
            if not used:
                options += [(1 << i, True) for i in range(26)]
            for letter, changed in options:
                joined = mask | letter
                if bin(joined).count("1") > k:
                    key, value = (letter, changed), parts + 1
                else:
                    key, value = (joined, changed), parts
                if value > new.get(key, 0):
                    new[key] = value
        states = new
    return max(states.values())

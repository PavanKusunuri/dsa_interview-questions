def get_max_repetitions(s1: str, n1: int, s2: str, n2: int) -> int:
    if not set(s2) <= set(s1):
        return 0

    def read_block(index: int) -> tuple[int, int]:
        gained = 0
        for c in s1:
            if c == s2[index]:
                index += 1
                if index == len(s2):
                    index, gained = 0, gained + 1
        return index, gained

    seen: dict[int, tuple[int, int]] = {}
    index = count = block = 0
    while block < n1:
        index, gained = read_block(index)
        count, block = count + gained, block + 1
        if index in seen:
            previous_block, previous_count = seen[index]
            cycles = (n1 - block) // (block - previous_block)
            block += cycles * (block - previous_block)
            count += cycles * (count - previous_count)
            seen = {}
        else:
            seen[index] = (block, count)
    return count // n2

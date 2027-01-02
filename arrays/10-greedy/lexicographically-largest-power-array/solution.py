def largest_power(nums: list[int]) -> list[int]:
    blocks = [nums]
    power = []
    for bit in range(14, -1, -1):
        length = 0
        for i, block in enumerate(blocks):
            having = [x for x in block if x >> bit & 1]
            length += len(having)
            if len(having) < len(block):
                if having:
                    blocks[i:i + 1] = [having, [x for x in block if not x >> bit & 1]]
                break
        power.append(length)
    return power

from functools import reduce

def count_effective(nums: list[int]) -> int:
    MOD = 10**9 + 7
    full = reduce(lambda a, b: a | b, nums)
    size = 1 << full.bit_length()
    inside = [0] * size
    for x in nums:
        inside[x] += 1
    step = 1
    while step < size:
        for base in range(step, size, 2 * step):
            inside[base:base + step] = [a + b for a, b in zip(inside[base:base + step], inside[base - step:base])]
        step *= 2
    power = [1]
    for _ in nums:
        power.append(power[-1] * 2 % MOD)
    keeping = 0
    for mask in range(full + 1):
        if mask | full == full:
            term = power[inside[mask]]
            keeping += -term if bin(full ^ mask).count("1") % 2 else term
    return (power[len(nums)] - keeping) % MOD

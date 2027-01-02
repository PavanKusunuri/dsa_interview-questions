def maximum_length(nums: list[int], k: int) -> int:
    residues = [x % k for x in nums]
    best = 0
    for total in range(k):
        length = [0] * k
        for r in residues:
            length[r] = length[(total - r) % k] + 1
        best = max(best, max(length))
    return best

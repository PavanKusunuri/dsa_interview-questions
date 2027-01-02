from math import inf

def max_size_slices(slices: list[int]) -> int:
    picks = len(slices) // 3

    def line(values):
        two_back = [0] + [-inf] * picks
        one_back = two_back[:]
        for v in values:
            current = [0] + [max(one_back[k], two_back[k - 1] + v) for k in range(1, picks + 1)]
            two_back, one_back = one_back, current
        return one_back[picks]

    return max(line(slices[1:]), line(slices[:-1]))

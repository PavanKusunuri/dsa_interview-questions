from itertools import pairwise

def sequence_reconstruction(nums, sequences):
    position = {x: i for i, x in enumerate(nums)}
    linked = set()
    for sequence in sequences:
        if any(x not in position for x in sequence):
            return False
        for a, b in pairwise(sequence):
            if position[a] >= position[b]:
                return False
            if position[a] + 1 == position[b]:
                linked.add(a)
    present = {x for sequence in sequences for x in sequence}
    return len(present) == len(nums) and len(linked) == len(nums) - 1

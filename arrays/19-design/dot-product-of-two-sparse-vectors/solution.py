class SparseVector:
    def __init__(self, nums):
        self.entries = {i: x for i, x in enumerate(nums) if x}

    def dot_product(self, vec: "SparseVector") -> int:
        # the tests pass the other vector as a plain list
        if isinstance(vec, list):
            vec = SparseVector(vec)
        small, large = sorted((self.entries, vec.entries), key=len)
        return sum(x * large.get(i, 0) for i, x in small.items())

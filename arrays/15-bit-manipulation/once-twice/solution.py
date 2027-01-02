def once_twice(nums):
    def count(values):
        ones = twos = 0
        for x in values:
            ones, twos = (ones & ~x) | (~ones & ~twos & x), (twos & ~x) | (ones & x)
        return ones, twos

    ones, twos = count(nums)
    bit = (ones | twos) & -(ones | twos)
    have = count(x for x in nums if x & bit)
    lack = count(x for x in nums if not x & bit)
    if ones & bit:
        return [have[0], lack[1]]
    return [lack[0], have[1]]

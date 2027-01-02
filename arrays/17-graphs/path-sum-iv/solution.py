def path_sum(nums):
    value = {x // 10: x % 10 for x in nums}

    def walk(key, above):
        total = above + value[key]
        depth, position = divmod(key, 10)
        children = [(depth + 1) * 10 + 2 * position - 1, (depth + 1) * 10 + 2 * position]
        present = [c for c in children if c in value]
        return sum(walk(c, total) for c in present) if present else total

    return walk(nums[0] // 10, 0)

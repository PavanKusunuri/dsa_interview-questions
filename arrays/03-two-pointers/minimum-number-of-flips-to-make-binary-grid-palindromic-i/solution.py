def min_flips(grid: list[list[int]]) -> int:
    def cost(lines):
        return sum(line[i] != line[-1 - i] for line in lines for i in range(len(line) // 2))

    return min(cost(grid), cost(list(zip(*grid))))

def min_cost(start_pos: list[int], home_pos: list[int], row_costs: list[int], col_costs: list[int]) -> int:
    def along(costs, a, b):
        if a <= b:
            return sum(costs[a + 1:b + 1])
        return sum(costs[b:a])

    return along(row_costs, start_pos[0], home_pos[0]) + along(col_costs, start_pos[1], home_pos[1])

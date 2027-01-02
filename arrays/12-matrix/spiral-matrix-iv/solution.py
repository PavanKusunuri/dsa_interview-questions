def spiral_matrix(m: int, n: int, head) -> list[list[int]]:
    # LeetCode passes a linked list; the tests here pass a plain list
    if not isinstance(head, list):
        values = []
        while head:
            values.append(head.val)
            head = head.next
        head = values
    grid = [[-1] * n for _ in range(m)]
    r = c = dc = 0
    dr, dc = 0, 1
    for value in head:
        grid[r][c] = value
        i, j = r + dr, c + dc
        if not (0 <= i < m and 0 <= j < n and grid[i][j] == -1):
            dr, dc = dc, -dr
        r, c = r + dr, c + dc
    return grid

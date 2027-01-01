def find_words_in_board(board: list[list[str]], words: list[str]) -> list[str]:
    root: dict = {}
    for word in words:
        node = root
        for c in word:
            node = node.setdefault(c, {})
        node["$"] = word

    rows, cols, found = len(board), len(board[0]), []

    def dfs(r: int, c: int, parent: dict) -> None:
        letter = board[r][c]
        node = parent.get(letter)
        if node is None:
            return
        if "$" in node:
            found.append(node.pop("$"))
        board[r][c] = "#"
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols:
                dfs(nr, nc, node)
        board[r][c] = letter
        if not node:
            del parent[letter]

    for r in range(rows):
        for c in range(cols):
            dfs(r, c, root)
    return found

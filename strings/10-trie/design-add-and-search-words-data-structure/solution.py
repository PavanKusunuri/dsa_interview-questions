class WordDictionary:
    def __init__(self):
        self.root = {}

    def add_word(self, word: str) -> None:
        node = self.root
        for c in word:
            node = node.setdefault(c, {})
        node["$"] = True

    def search(self, word: str) -> bool:
        def dfs(node: dict, i: int) -> bool:
            if i == len(word):
                return "$" in node
            if word[i] == ".":
                return any(dfs(child, i + 1) for key, child in node.items() if key != "$")
            return word[i] in node and dfs(node[word[i]], i + 1)

        return dfs(self.root, 0)

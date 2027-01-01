class FileSystem:
    def __init__(self):
        self.root = {"children": {}, "content": None}

    def _node(self, path: str) -> dict:
        node = self.root
        for name in filter(None, path.split("/")):
            node = node["children"].setdefault(name, {"children": {}, "content": None})
        return node

    def ls(self, path: str) -> list[str]:
        node = self._node(path)
        if node["content"] is not None:
            return [path.rsplit("/", 1)[-1]]
        return sorted(node["children"])

    def mkdir(self, path: str) -> None:
        self._node(path)

    def add_content_to_file(self, path: str, content: str) -> None:
        node = self._node(path)
        node["content"] = (node["content"] or "") + content

    def read_content_from_file(self, path: str) -> str:
        return self._node(path)["content"]

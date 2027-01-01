class Codec:
    def encode(self, strs: list[str]) -> str:
        return "".join(f"{len(s)}#{s}" for s in strs)

    def decode(self, data: str) -> list[str]:
        result, i = [], 0
        while i < len(data):
            mark = data.index("#", i)
            end = mark + 1 + int(data[i:mark])
            result.append(data[mark + 1:end])
            i = end
        return result

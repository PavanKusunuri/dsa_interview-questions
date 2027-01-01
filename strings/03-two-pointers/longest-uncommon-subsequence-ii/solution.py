def find_lus_length(strs: list[str]) -> int:
    def is_sub(a: str, b: str) -> bool:
        chars = iter(b)
        return all(c in chars for c in a)

    return max((len(a) for i, a in enumerate(strs)
                if not any(i != j and is_sub(a, b) for j, b in enumerate(strs))), default=-1)

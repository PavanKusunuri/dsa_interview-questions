def generate_valid_strings(n: int, k: int) -> list[str]:
    result: list[str] = []

    def build(prefix: str, budget: int) -> None:
        i = len(prefix)
        if i == n:
            result.append(prefix)
            return
        build(prefix + "0", budget)
        if not prefix.endswith("1") and i <= budget:
            build(prefix + "1", budget - i)

    build("", k)
    return result

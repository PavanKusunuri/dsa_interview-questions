def calculate_instruction_score(instructions: list[str], values: list[int]) -> int:
    seen, i, score = set(), 0, 0
    while 0 <= i < len(instructions) and i not in seen:
        seen.add(i)
        if instructions[i] == "add":
            score += values[i]
            i += 1
        else:
            i += values[i]
    return score

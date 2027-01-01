def restore_ip_addresses(s: str) -> list[str]:
    result, parts = [], []

    def backtrack(start: int) -> None:
        if len(parts) == 4:
            if start == len(s):
                result.append(".".join(parts))
            return
        for end in range(start + 1, min(start + 3, len(s)) + 1):
            segment = s[start:end]
            if int(segment) > 255 or (len(segment) > 1 and segment[0] == "0"):
                break
            parts.append(segment)
            backtrack(end)
            parts.pop()

    backtrack(0)
    return result

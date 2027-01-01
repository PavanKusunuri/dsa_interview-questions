def exclusive_time(n: int, logs: list[str]) -> list[int]:
    result, stack, previous = [0] * n, [], 0
    for log in logs:
        identifier, kind, time = log.split(":")
        time = int(time)
        if kind == "start":
            if stack:
                result[stack[-1]] += time - previous
            stack.append(int(identifier))
            previous = time
        else:
            result[stack.pop()] += time - previous + 1
            previous = time + 1
    return result

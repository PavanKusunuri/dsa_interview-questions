def min_penalty(period: int, lights: list[int], arrivalTime: list[int]) -> int:
    green = max(lights)
    return max(0 if t % period < green else period - t % period for t in arrivalTime)

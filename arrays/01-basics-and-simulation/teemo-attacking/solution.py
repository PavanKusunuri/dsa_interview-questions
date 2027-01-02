def find_poisoned_duration(time_series: list[int], duration: int) -> int:
    return duration + sum(min(b - a, duration) for a, b in zip(time_series, time_series[1:]))

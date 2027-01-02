def min_processing_time(processorTime: list[int], tasks: list[int]) -> int:
    longest = sorted(tasks, reverse=True)[::4]
    return max(p + t for p, t in zip(sorted(processorTime), longest))

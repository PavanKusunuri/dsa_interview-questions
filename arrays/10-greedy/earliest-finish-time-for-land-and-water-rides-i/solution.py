def earliest_finish_time(landStartTime: list[int], landDuration: list[int], waterStartTime: list[int], waterDuration: list[int]) -> int:
    def order(starts, durations, later_starts, later_durations):
        first = min(s + d for s, d in zip(starts, durations))
        return min(max(first, s) + d for s, d in zip(later_starts, later_durations))

    return min(
        order(landStartTime, landDuration, waterStartTime, waterDuration),
        order(waterStartTime, waterDuration, landStartTime, landDuration),
    )

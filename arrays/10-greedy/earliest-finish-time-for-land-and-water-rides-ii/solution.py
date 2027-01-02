def earliest_finish_time(landStartTime: list[int], landDuration: list[int], waterStartTime: list[int], waterDuration: list[int]) -> int:
    land = min(map(sum, zip(landStartTime, landDuration)))
    water = min(map(sum, zip(waterStartTime, waterDuration)))
    return min(
        min(max(land, s) + d for s, d in zip(waterStartTime, waterDuration)),
        min(max(water, s) + d for s, d in zip(landStartTime, landDuration)),
    )

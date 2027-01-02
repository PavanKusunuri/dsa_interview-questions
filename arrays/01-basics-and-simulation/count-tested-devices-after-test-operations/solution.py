def count_tested_devices(batteryPercentages: list[int]) -> int:
    tested = 0
    for battery in batteryPercentages:
        tested += battery > tested
    return tested

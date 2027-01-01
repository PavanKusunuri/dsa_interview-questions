def slowest_key(release_times: list[int], keys_pressed: str) -> str:
    durations = [b - a for a, b in zip([0] + release_times, release_times)]
    return max(zip(durations, keys_pressed))[1]

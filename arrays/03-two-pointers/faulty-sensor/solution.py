def bad_sensor(sensor1, sensor2):
    n = len(sensor1)
    i = 0
    while i < n and sensor1[i] == sensor2[i]:
        i += 1
    if i >= n - 1:
        return -1
    first = sensor1[i:n - 1] == sensor2[i + 1:]
    second = sensor2[i:n - 1] == sensor1[i + 1:]
    if first == second:
        return -1
    return 1 if first else 2

def get_collision_times(cars: list[list[int]]) -> list[float]:
    result = [-1.0] * len(cars)
    stack = []
    for i in range(len(cars) - 1, -1, -1):
        position, speed = cars[i]
        while stack:
            j = stack[-1]
            other, slower = cars[j]
            if speed > slower:
                time = (other - position) / (speed - slower)
                if result[j] < 0 or time <= result[j]:
                    result[i] = time
                    break
            stack.pop()
        stack.append(i)
    return result

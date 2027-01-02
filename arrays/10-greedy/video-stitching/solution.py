def video_stitching(clips: list[list[int]], time: int) -> int:
    reach = [0] * time
    for start, end in clips:
        if start < time:
            reach[start] = max(reach[start], end)
    count = end = farthest = 0
    for i in range(time):
        farthest = max(farthest, reach[i])
        if i == end:
            if farthest <= i:
                return -1
            count, end = count + 1, farthest
    return count

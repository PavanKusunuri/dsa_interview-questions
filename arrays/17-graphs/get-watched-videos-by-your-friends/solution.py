from collections import Counter

def watched_videos_by_friends(watched_videos: list[list[str]], friends: list[list[int]], id: int, level: int) -> list[str]:
    seen, frontier = {id}, [id]
    for _ in range(level):
        following = []
        for person in frontier:
            for friend in friends[person]:
                if friend not in seen:
                    seen.add(friend)
                    following.append(friend)
        frontier = following
    count = Counter(video for person in frontier for video in watched_videos[person])
    return sorted(count, key=lambda v: (count[v], v))

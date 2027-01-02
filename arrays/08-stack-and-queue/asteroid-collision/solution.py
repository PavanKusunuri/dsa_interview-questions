def asteroid_collision(asteroids: list[int]) -> list[int]:
    stack = []
    for a in asteroids:
        while a < 0 and stack and 0 < stack[-1] < -a:
            stack.pop()
        if a < 0 and stack and stack[-1] == -a:
            stack.pop()
        elif a > 0 or not stack or stack[-1] < 0:
            stack.append(a)
    return stack

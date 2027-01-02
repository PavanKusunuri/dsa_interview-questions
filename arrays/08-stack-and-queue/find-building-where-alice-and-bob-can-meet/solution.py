from bisect import bisect_left
from collections import defaultdict

def leftmost_building_queries(heights: list[int], queries: list[list[int]]) -> list[int]:
    result = [-1] * len(queries)
    pending = defaultdict(list)
    for q, (a, b) in enumerate(queries):
        a, b = sorted((a, b))
        if a == b or heights[a] < heights[b]:
            result[q] = b
        else:
            pending[b].append((q, heights[a]))
    negated, stack = [], []
    for i in range(len(heights) - 1, -1, -1):
        for q, x in pending[i]:
            at = bisect_left(negated, -x)
            if at:
                result[q] = stack[at - 1]
        while stack and heights[stack[-1]] <= heights[i]:
            stack.pop()
            negated.pop()
        stack.append(i)
        negated.append(-heights[i])
    return result

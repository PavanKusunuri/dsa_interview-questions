# Get Watched Videos by Your Friends

**Difficulty:** Medium · **Source:** [LeetCode 1311](https://leetcode.com/problems/get-watched-videos-by-your-friends/)

## Problem

Videos watched by friends exactly `level` steps away, least popular first.

## Example

```text
input:  [["A", "B"], ["C"], ["B", "C"], ["D"]], [[1, 2], [0, 3], [0, 3], [1, 2]], 0, 1
output: ["B", "C"]
```

## Approach

**BFS level by level**, then count videos of the people on that level.

## Complexity

- Time: O(n + edges + V log V)
- Space: O(n + V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

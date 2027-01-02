# Making A Large Island

**Difficulty:** Hard · **Source:** [LeetCode 827](https://leetcode.com/problems/making-a-large-island/)

## Problem

Largest island obtainable by turning at most one water cell into land.

## Example

```text
input:  [[1, 0], [0, 1]]
output: 3
```

## Approach

**Label each island with its size**, then for each water cell add the sizes of the distinct neighbouring islands.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

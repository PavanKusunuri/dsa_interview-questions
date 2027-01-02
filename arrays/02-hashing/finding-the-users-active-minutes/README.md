# Finding the Users Active Minutes

**Difficulty:** Medium · **Source:** [LeetCode 1817](https://leetcode.com/problems/finding-the-users-active-minutes/)

## Problem

For each activity level, how many users had that many distinct active minutes?

## Example

```text
input:  [[0, 5], [1, 2], [0, 2], [0, 5], [1, 3]], 5
output: [0, 2, 0, 0, 0]
```

## Approach

**Set of minutes per user**, then count the set sizes.

## Complexity

- Time: O(n + k)
- Space: O(n + k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

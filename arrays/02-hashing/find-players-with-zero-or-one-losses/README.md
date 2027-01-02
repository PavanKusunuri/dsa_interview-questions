# Find Players With Zero or One Losses

**Difficulty:** Medium · **Source:** [LeetCode 2225](https://leetcode.com/problems/find-players-with-zero-or-one-losses/)

## Problem

Players with no losses and players with exactly one.

## Example

```text
input:  [[1, 3], [2, 3], [3, 6], [5, 6], [5, 7], [4, 5], [4, 8], [4, 9], [10, 4], [10, 9]]
output: [[1, 2, 10], [4, 5, 7, 8]]
```

## Approach

**Count losses**, registering winners with zero, then sort.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

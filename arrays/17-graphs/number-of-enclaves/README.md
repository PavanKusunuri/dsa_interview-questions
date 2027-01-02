# Number of Enclaves

**Difficulty:** Medium · **Source:** [LeetCode 1020](https://leetcode.com/problems/number-of-enclaves/)

## Problem

Count land cells from which the border cannot be reached.

## Example

```text
input:  [[0, 0, 0, 0], [1, 0, 1, 0], [0, 1, 1, 0], [0, 0, 0, 0]]
output: 3
```

## Approach

**Sink everything connected to the border**, then count what is left.

## Complexity

- Time: O(m n)
- Space: O(m n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

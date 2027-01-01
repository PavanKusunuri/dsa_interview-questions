# Check Gaps Between Equal Letters

**Difficulty:** Easy · **Source:** [LeetCode 2399](https://leetcode.com/problems/check-distances-between-same-letters/)

## Problem

Every letter occurs exactly twice. Does each pair have the required number of letters between them?

## Example

```text
input:  "abaccb", [1, 3, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
output: true
```

## Approach

Record the first position and check at the second.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Maximum Equal Frequency

**Difficulty:** Hard · **Source:** [LeetCode 1224](https://leetcode.com/problems/maximum-equal-frequency/)

## Problem

Longest prefix where removing one element leaves all counts equal.

## Example

```text
input:  [2, 2, 1, 1, 5, 3, 3, 5]
output: 7
```

## Approach

Track each value's count and **how many values have each count**, then check the few valid shapes.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

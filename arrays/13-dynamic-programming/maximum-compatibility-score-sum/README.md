# Maximum Compatibility Score Sum

**Difficulty:** Medium · **Source:** [LeetCode 1947](https://leetcode.com/problems/maximum-compatibility-score-sum/)

## Problem

Pair students with mentors to maximise matching answers.

## Example

```text
input:  [[1, 1, 0], [1, 0, 1], [0, 0, 1]], [[1, 0, 0], [0, 0, 1], [1, 1, 0]]
output: 8
```

## Approach

**Bitmask DP** over which mentors are already taken.

## Complexity

- Time: O(m 2^m)
- Space: O(2^m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

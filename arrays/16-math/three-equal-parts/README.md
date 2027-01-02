# Three Equal Parts

**Difficulty:** Hard · **Source:** [LeetCode 927](https://leetcode.com/problems/three-equal-parts/)

## Problem

Cut a binary array into three parts with equal binary value.

## Example

```text
input:  [1, 0, 1, 0, 1]
output: [0, 3]
```

## Approach

Each part gets a third of the ones. The **third part's pattern** (from its first one) must appear in the other two.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Number of Stable Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 3686](https://leetcode.com/problems/number-of-stable-subsequences/)

## Problem

Count subsequences without three consecutive elements of equal parity.

## Example

```text
input:  [1, 3, 5]
output: 6
```

## Approach

DP on the **parity and length of the trailing run**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

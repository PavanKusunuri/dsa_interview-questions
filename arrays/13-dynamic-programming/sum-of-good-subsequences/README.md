# Sum of Good Subsequences

**Difficulty:** Hard · **Source:** [LeetCode 3351](https://leetcode.com/problems/sum-of-good-subsequences/)

## Problem

Total of all subsequences whose neighbouring elements differ by exactly one.

## Example

```text
input:  [1, 2, 1]
output: 14
```

## Approach

Per value keep the **number and total sum** of good subsequences ending there.

## Complexity

- Time: O(n)
- Space: O(V)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

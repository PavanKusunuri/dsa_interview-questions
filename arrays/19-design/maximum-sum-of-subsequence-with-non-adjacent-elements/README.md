# Maximum Sum of Subsequence With Non-adjacent Elements

**Difficulty:** Hard · **Source:** [LeetCode 3165](https://leetcode.com/problems/maximum-sum-of-subsequence-with-non-adjacent-elements/)

## Problem

Sum of the best non-adjacent subsequence after each point update.

## Example

```text
input:  [3, 5, 9], [[1, -2], [0, -3]]
output: 21
```

## Approach

**Segment tree** storing the best sum for each choice of whether the two end elements may be used.

## Complexity

- Time: O((n + q) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

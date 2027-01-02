# Split Array Largest Sum

**Difficulty:** Hard · **Source:** [LeetCode 410](https://leetcode.com/problems/split-array-largest-sum/)

## Problem

Split the array into `k` contiguous parts minimising the largest part sum.

## Example

```text
input:  [7, 2, 5, 10, 8], 2
output: 18
```

## Approach

**Binary search the limit:** greedily count how many parts are needed so that none exceeds it.

## Complexity

- Time: O(n log sum)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

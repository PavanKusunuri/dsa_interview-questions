# Sum of Floored Pairs

**Difficulty:** Hard · **Source:** [LeetCode 1862](https://leetcode.com/problems/sum-of-floored-pairs/)

## Problem

Sum `floor(a / b)` over all ordered pairs.

## Example

```text
input:  [2, 5, 9]
output: 10
```

## Approach

For each divisor value, count the numbers in every **block `[kv, (k+1)v)`** using prefix counts.

## Complexity

- Time: O(max log max)
- Space: O(max)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

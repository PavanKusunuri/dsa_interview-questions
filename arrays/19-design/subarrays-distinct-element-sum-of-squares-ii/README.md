# Subarrays Distinct Element Sum of Squares II

**Difficulty:** Hard · **Source:** [LeetCode 2916](https://leetcode.com/problems/subarrays-distinct-element-sum-of-squares-ii/)

## Problem

Sum of squared distinct counts over all subarrays (large input).

## Example

```text
input:  [1, 2, 1]
output: 15
```

## Approach

Moving the right end adds one to a **range of starts**; `(c+1)^2 - c^2 = 2c+1`, so two Fenwick trees suffice.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

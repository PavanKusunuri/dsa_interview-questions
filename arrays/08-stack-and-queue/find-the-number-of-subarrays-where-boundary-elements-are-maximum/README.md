# Find the Number of Subarrays Where Boundary Elements Are Maximum

**Difficulty:** Hard · **Source:** [LeetCode 3113](https://leetcode.com/problems/find-the-number-of-subarrays-where-boundary-elements-are-maximum/)

## Problem

Count subarrays whose first and last elements equal the maximum.

## Example

```text
input:  [1, 4, 3, 3, 2]
output: 6
```

## Approach

**Monotonic stack** of values with multiplicities; each position pairs with equal values still visible.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

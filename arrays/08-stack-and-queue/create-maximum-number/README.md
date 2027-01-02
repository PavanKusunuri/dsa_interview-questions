# Create Maximum Number

**Difficulty:** Hard · **Source:** [LeetCode 321](https://leetcode.com/problems/create-maximum-number/)

## Problem

Largest `k`-digit number formed from two digit arrays, keeping each array's order.

## Example

```text
input:  [3, 4, 6, 5], [9, 1, 2, 5, 8, 3], 5
output: [9, 8, 6, 5, 3]
```

## Approach

For every split of `k`, take the **best subsequence** of each array with a stack, then merge greedily by the larger remainder.

## Complexity

- Time: O(k (m + n + k^2))
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

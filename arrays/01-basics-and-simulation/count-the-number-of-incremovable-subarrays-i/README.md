# Count the Number of Incremovable Subarrays I

**Difficulty:** Easy · **Source:** [LeetCode 2970](https://leetcode.com/problems/count-the-number-of-incremovable-subarrays-i/)

## Problem

Count subarrays whose removal leaves a strictly increasing array (small input).

## Example

```text
input:  [1, 2, 3, 4]
output: 10
```

## Approach

**Try every removal** and check what remains.

## Complexity

- Time: O(n^3)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

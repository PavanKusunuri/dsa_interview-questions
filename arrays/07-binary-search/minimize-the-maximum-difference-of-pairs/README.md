# Minimize the Maximum Difference of Pairs

**Difficulty:** Medium · **Source:** [LeetCode 2616](https://leetcode.com/problems/minimize-the-maximum-difference-of-pairs/)

## Problem

Smallest possible largest difference among `p` disjoint pairs.

## Example

```text
input:  [10, 1, 2, 7, 1, 3], 2
output: 1
```

## Approach

**Binary search the limit**, pairing sorted neighbours greedily.

## Complexity

- Time: O(n log n + n log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Sort Array by Increasing Frequency

**Difficulty:** Easy · **Source:** [LeetCode 1636](https://leetcode.com/problems/sort-array-by-increasing-frequency/)

## Problem

Sort by frequency ascending, larger values first on ties.

## Example

```text
input:  [1, 1, 2, 2, 2, 3]
output: [3, 1, 1, 2, 2, 2]
```

## Approach

Count, then sort with the key **(frequency, negated value)**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

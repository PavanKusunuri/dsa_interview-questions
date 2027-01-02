# Count of Smaller Numbers After Self

**Difficulty:** Hard · **Source:** [LeetCode 315](https://leetcode.com/problems/count-of-smaller-numbers-after-self/)

## Problem

For each element, count the smaller elements to its right.

## Example

```text
input:  [5, 2, 6, 1]
output: [2, 1, 1, 0]
```

## Approach

Scan **from the right**, recording values in a Fenwick tree indexed by rank and querying how many are smaller.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Sort Integers by The Number of 1 Bits

**Difficulty:** Easy · **Source:** [LeetCode 1356](https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/)

## Problem

Sort by the number of one bits, then by value.

## Example

```text
input:  [0, 1, 2, 3, 4, 5, 6, 7, 8]
output: [0, 1, 2, 4, 8, 3, 5, 6, 7]
```

## Approach

Sort with the pair **(bit count, value)** as the key.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

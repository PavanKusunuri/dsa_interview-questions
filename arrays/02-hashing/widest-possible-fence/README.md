# Widest Possible Fence

**Difficulty:** Hard · **Source:** [LeetCode 4007](https://leetcode.com/problems/widest-possible-fence/)

## Problem

Widest fence of equal planks, possibly gluing pairs.

## Example

```text
input:  [1, 3, 2, 5, 7, 5, 4, 2, 1]
output: 4
```

## Approach

For each height count single planks plus **disjoint pairs summing to it**.

## Complexity

- Time: O(d^2)
- Space: O(d^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

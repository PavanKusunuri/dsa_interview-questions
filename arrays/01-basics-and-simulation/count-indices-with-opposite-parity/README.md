# Count Indices With Opposite Parity

**Difficulty:** Easy · **Source:** [LeetCode 3917](https://leetcode.com/problems/count-indices-with-opposite-parity/)

## Problem

For each element, count later elements of the other parity.

## Example

```text
input:  [1, 2, 3, 4]
output: [2, 1, 1, 0]
```

## Approach

Sweep **from the right** with a count per parity.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

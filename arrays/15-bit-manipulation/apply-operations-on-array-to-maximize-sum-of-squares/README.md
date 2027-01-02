# Apply Operations on Array to Maximize Sum of Squares

**Difficulty:** Hard · **Source:** [LeetCode 2897](https://leetcode.com/problems/apply-operations-on-array-to-maximize-sum-of-squares/)

## Problem

Largest sum of squares of `k` elements after moving bits around with AND/OR.

## Example

```text
input:  [2, 6, 5, 8], 2
output: 261
```

## Approach

Bits can be **redistributed freely**: pack as many as possible into each chosen number in turn.

## Complexity

- Time: O(31n)
- Space: O(31)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

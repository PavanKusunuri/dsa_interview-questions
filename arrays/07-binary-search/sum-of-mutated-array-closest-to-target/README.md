# Sum of Mutated Array Closest to Target

**Difficulty:** Medium · **Source:** [LeetCode 1300](https://leetcode.com/problems/sum-of-mutated-array-closest-to-target/)

## Problem

Cap all values at some number so the sum is as close as possible to the target.

## Example

```text
input:  [4, 9, 3], 10
output: 3
```

## Approach

After sorting, find where the **equal share** of the remaining target falls below the next element, then round half down.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

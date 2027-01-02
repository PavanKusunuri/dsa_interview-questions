# Find Missing Observations

**Difficulty:** Medium · **Source:** [LeetCode 2028](https://leetcode.com/problems/find-missing-observations/)

## Problem

Fill in `n` missing dice rolls so the overall mean is as given.

## Example

```text
input:  [3, 2, 4, 3], 4, 2
output: [6, 6]   (other answers may also be valid)
```

## Approach

The missing sum is fixed; **spread it evenly** if it lies between `n` and `6n`.

## Complexity

- Time: O(m + n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

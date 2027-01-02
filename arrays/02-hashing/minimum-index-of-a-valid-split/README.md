# Minimum Index of a Valid Split

**Difficulty:** Medium · **Source:** [LeetCode 2780](https://leetcode.com/problems/minimum-index-of-a-valid-split/)

## Problem

Earliest split where both sides keep the same majority element.

## Example

```text
input:  [1, 2, 2, 2]
output: 2
```

## Approach

Both sides must be dominated by the **overall majority**; count it on the left.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

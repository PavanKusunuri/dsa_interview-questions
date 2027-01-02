# Transform Array to All Equal Elements

**Difficulty:** Medium · **Source:** [LeetCode 3576](https://leetcode.com/problems/transform-array-to-all-equal-elements/)

## Problem

Can at most `k` adjacent double flips make all signs equal?

## Example

```text
input:  [1, -1, 1, -1, 1], 3
output: true
```

## Approach

For each target sign, **flip greedily from the left** and check the last element.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

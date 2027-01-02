# Sliding Subarray Beauty

**Difficulty:** Medium · **Source:** [LeetCode 2653](https://leetcode.com/problems/sliding-subarray-beauty/)

## Problem

The `x`-th smallest negative value in every window of size `k`.

## Example

```text
input:  [1, -1, -3, -2, 3], 3, 2
output: [-1, -2, -2]
```

## Approach

Values are tiny, so keep **counts of each negative value** and walk them.

## Complexity

- Time: O(50n)
- Space: O(50)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

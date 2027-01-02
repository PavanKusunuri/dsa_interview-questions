# Valid Mountain Array

**Difficulty:** Easy · **Source:** [LeetCode 941](https://leetcode.com/problems/valid-mountain-array/)

## Problem

Does the array strictly rise to a single peak and then strictly fall?

## Example

```text
input:  [2, 1]
output: false
```

## Approach

**Climb from the left** and check the peak is inside and the rest descends.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Find Peak Element

**Difficulty:** Medium · **Source:** [LeetCode 162](https://leetcode.com/problems/find-peak-element/)

## Problem

Return the index of any element larger than both neighbours, in logarithmic time.

## Example

```text
input:  [1, 2, 3, 1]
output: 2
```

## Approach

If the middle is on a **rising slope**, a peak exists to the right; otherwise at the middle or left.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

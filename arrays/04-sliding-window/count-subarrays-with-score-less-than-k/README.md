# Count Subarrays With Score Less Than K

**Difficulty:** Hard · **Source:** [LeetCode 2302](https://leetcode.com/problems/count-subarrays-with-score-less-than-k/)

## Problem

Count subarrays whose sum times length is below `k`.

## Example

```text
input:  [2, 1, 4, 3, 5], 10
output: 6
```

## Approach

The score only grows with the window, so use a **sliding window** and count the starts that work for each end.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

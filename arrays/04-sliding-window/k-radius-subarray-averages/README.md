# K Radius Subarray Averages

**Difficulty:** Medium · **Source:** [LeetCode 2090](https://leetcode.com/problems/k-radius-subarray-averages/)

## Problem

Average of the window of radius `k` around each index.

## Example

```text
input:  [7, 4, 3, 9, 1, 8, 5, 2, 6], 3
output: [-1, -1, -1, 5, 4, 4, -1, -1, -1]
```

## Approach

Slide a **fixed-width window sum**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

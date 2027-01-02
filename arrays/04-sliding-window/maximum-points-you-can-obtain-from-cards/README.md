# Maximum Points You Can Obtain from Cards

**Difficulty:** Medium · **Source:** [LeetCode 1423](https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/)

## Problem

Take exactly `k` cards from the two ends for the largest total.

## Example

```text
input:  [1, 2, 3, 4, 5, 6, 1], 3
output: 12
```

## Approach

Start with the first `k`, then **trade one front card for one back card** at a time.

## Complexity

- Time: O(k)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

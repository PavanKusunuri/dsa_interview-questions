# Minimum Total Cost to Process All Elements

**Difficulty:** Medium · **Source:** [LeetCode 3987](https://leetcode.com/problems/minimum-total-cost-to-process-all-elements/)

## Problem

Total cost of the refills when the i-th refill costs `i`.

## Example

```text
input:  [1, 2, 3, 4], 4
output: 3
```

## Approach

The number of refills is **`(sum - 1) // k`**; add them up as a series.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

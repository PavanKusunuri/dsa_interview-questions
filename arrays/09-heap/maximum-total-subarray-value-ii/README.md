# Maximum Total Subarray Value II

**Difficulty:** Hard · **Source:** [LeetCode 3691](https://leetcode.com/problems/maximum-total-subarray-value-ii/)

## Problem

Best total of max minus min over `k` different subarrays.

## Example

```text
input:  [1, 3, 2], 2
output: 4
```

## Approach

For each left end the value only drops as the right end moves in: a **heap over left ends** with sparse tables.

## Complexity

- Time: O((n + k) log n)
- Space: O(n log n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

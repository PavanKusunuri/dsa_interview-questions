# Maximize Cyclic Partition Score

**Difficulty:** Hard · **Source:** [LeetCode 3743](https://leetcode.com/problems/maximize-cyclic-partition-score/)

## Problem

Best sum of ranges when a circular array is cut into at most `k` parts.

## Example

```text
input:  [1, 2, 3, 3], 2
output: 3
```

## Approach

Some cut touches the **global maximum**, leaving two linear arrays; DP like `k` stock trades in either order.

## Complexity

- Time: O(nk)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

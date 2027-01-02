# Maximal Score After Applying K Operations

**Difficulty:** Medium · **Source:** [LeetCode 2530](https://leetcode.com/problems/maximal-score-after-applying-k-operations/)

## Problem

Best score after `k` picks, each leaving a third of the picked value.

## Example

```text
input:  [10, 10, 10, 10, 10], 5
output: 50
```

## Approach

Always take the **current maximum**, using a max-heap.

## Complexity

- Time: O((n + k) log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

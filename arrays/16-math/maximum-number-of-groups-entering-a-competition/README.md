# Maximum Number of Groups Entering a Competition

**Difficulty:** Medium · **Source:** [LeetCode 2358](https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/)

## Problem

Most groups with strictly increasing size and grade total.

## Example

```text
input:  [10, 6, 12, 7, 3, 5]
output: 3
```

## Approach

Sorted students with sizes 1, 2, 3, ... satisfy both rules: find the **largest `k` with `k(k+1)/2 <= n`**.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

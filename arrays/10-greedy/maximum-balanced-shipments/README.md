# Maximum Balanced Shipments

**Difficulty:** Medium · **Source:** [LeetCode 3638](https://leetcode.com/problems/maximum-balanced-shipments/)

## Problem

Most disjoint subarrays whose last element is below their maximum.

## Example

```text
input:  [2, 5, 1, 4, 3]
output: 2
```

## Approach

**Close a shipment** as soon as an element falls below the running maximum.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

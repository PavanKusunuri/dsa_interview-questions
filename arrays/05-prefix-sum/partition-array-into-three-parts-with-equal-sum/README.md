# Partition Array Into Three Parts With Equal Sum

**Difficulty:** Easy · **Source:** [LeetCode 1013](https://leetcode.com/problems/partition-array-into-three-parts-with-equal-sum/)

## Problem

Can the array be cut into three parts of equal sum?

## Example

```text
input:  [0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1]
output: true
```

## Approach

**Greedily cut** each time the running sum reaches a third; two cuts with elements left over succeed.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

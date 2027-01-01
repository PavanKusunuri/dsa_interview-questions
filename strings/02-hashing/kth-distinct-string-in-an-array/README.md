# K-th Distinct String

**Difficulty:** Easy · **Source:** [LeetCode 2053](https://leetcode.com/problems/kth-distinct-string-in-an-array/)

## Problem

Return the `k`-th string that appears exactly once, or `""`.

## Example

```text
input:  ["d", "b", "c", "b", "c", "a"], 2
output: "a"
```

## Approach

Count, then walk in the original order.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

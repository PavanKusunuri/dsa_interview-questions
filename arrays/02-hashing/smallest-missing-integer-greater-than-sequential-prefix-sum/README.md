# Smallest Missing Integer Greater Than Sequential Prefix Sum

**Difficulty:** Easy · **Source:** [LeetCode 2996](https://leetcode.com/problems/smallest-missing-integer-greater-than-sequential-prefix-sum/)

## Problem

Smallest missing integer at least the sum of the sequential prefix.

## Example

```text
input:  [1, 2, 3, 2, 5]
output: 6
```

## Approach

Sum the prefix, then **step up while present**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

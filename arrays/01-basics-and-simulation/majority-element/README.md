# Majority Element

**Difficulty:** Easy · **Source:** [LeetCode 169](https://leetcode.com/problems/majority-element/)

## Problem

Find the value occurring more than `n / 2` times.

## Example

```text
input:  [3, 2, 3]
output: 3
```

## Approach

**Boyer-Moore voting:** pair off different values; the majority is what survives.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

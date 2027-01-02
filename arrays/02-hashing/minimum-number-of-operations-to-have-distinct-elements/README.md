# Minimum Number of Operations to Have Distinct Elements

**Difficulty:** Medium · **Source:** [LeetCode 3779](https://leetcode.com/problems/minimum-number-of-operations-to-have-distinct-elements/)

## Problem

Removals of three from the front until the rest is distinct.

## Example

```text
input:  [3, 8, 3, 6, 5, 8]
output: 1
```

## Approach

Find the **longest distinct suffix**; the prefix before it goes three at a time.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

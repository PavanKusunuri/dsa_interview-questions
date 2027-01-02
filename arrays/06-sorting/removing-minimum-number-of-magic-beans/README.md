# Removing Minimum Number of Magic Beans

**Difficulty:** Medium · **Source:** [LeetCode 2171](https://leetcode.com/problems/removing-minimum-number-of-magic-beans/)

## Problem

Fewest beans removed so all non-empty bags hold the same number.

## Example

```text
input:  [4, 1, 6, 5]
output: 4
```

## Approach

Sorted, keeping size `x` retains **`x` times the number of bags at least that big**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Minimum Elements to Add to Form a Given Sum

**Difficulty:** Medium · **Source:** [LeetCode 1785](https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/)

## Problem

Fewest bounded elements to add so the sum reaches a goal.

## Example

```text
input:  [1, -1, 1], 3, -4
output: 2
```

## Approach

Close the gap with the **largest allowed value** each time.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Maximize the Total Height of Unique Towers

**Difficulty:** Medium · **Source:** [LeetCode 3301](https://leetcode.com/problems/maximize-the-total-height-of-unique-towers/)

## Problem

Largest total of distinct positive tower heights under the limits.

## Example

```text
input:  [2, 3, 4, 3]
output: 10
```

## Approach

Sort limits descending; each tower takes the **highest unused height**.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

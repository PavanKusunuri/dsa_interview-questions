# Delete Greatest Value in Each Row

**Difficulty:** Easy · **Source:** [LeetCode 2500](https://leetcode.com/problems/delete-greatest-value-in-each-row/)

## Problem

Repeatedly remove each row's maximum and add the largest removed.

## Example

```text
input:  [[1, 2, 4], [3, 3, 1]]
output: 8
```

## Approach

**Sort every row**, then sum the column maxima.

## Complexity

- Time: O(mn log n)
- Space: O(mn)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

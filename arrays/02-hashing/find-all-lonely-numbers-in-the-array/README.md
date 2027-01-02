# Find All Lonely Numbers in the Array

**Difficulty:** Medium · **Source:** [LeetCode 2150](https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/)

## Problem

Values appearing once with neither neighbouring value present.

## Example

```text
input:  [10, 6, 5, 8]
output: [10, 8]
```

## Approach

**Count the values** and check `x - 1` and `x + 1`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

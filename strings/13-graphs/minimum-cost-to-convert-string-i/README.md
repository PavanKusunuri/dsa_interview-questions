# Cheapest Character Conversion I

**Difficulty:** Medium · **Source:** [LeetCode 2976](https://leetcode.com/problems/minimum-cost-to-convert-string-i/)

## Problem

Characters can be converted along weighted rules, repeatedly. Convert `source` into `target`.

## Example

```text
input:  "abcd", "acbe", ["a", "b", "c", "c", "e", "d"], ["b", "c", "b", "e", "b", "e"], [2, 5, 5, 1, 2, 20]
output: 28
```

## Approach

**Floyd-Warshall** over the 26 letters, then add up the cost of every position.

## Complexity

- Time: O(26^3 + n + rules)
- Space: O(26^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

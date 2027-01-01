# Count Asterisks Outside Bars

**Difficulty:** Easy · **Source:** [LeetCode 2315](https://leetcode.com/problems/count-asterisks/)

## Problem

Bars `|` pair up in order. Count the `*`s that are not between a pair.

## Example

```text
input:  "l|*e*et|c**o|*de|"
output: 2
```

## Approach

Split on bars; the even-numbered pieces are outside.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

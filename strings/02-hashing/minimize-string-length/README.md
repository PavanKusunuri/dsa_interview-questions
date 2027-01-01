# Minimise Length by Deleting Repeats

**Difficulty:** Easy · **Source:** [LeetCode 2716](https://leetcode.com/problems/minimize-string-length/)

## Problem

Delete the nearest equal letter to the left or right of any position, repeatedly. Return the shortest length.

## Example

```text
input:  "aaabc"
output: 3
```

## Approach

Every letter can be reduced to one copy, so count the distinct letters.

## Complexity

- Time: O(n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

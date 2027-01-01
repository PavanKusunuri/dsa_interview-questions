# Length Left after Balanced Removals

**Difficulty:** Medium · **Source:** [LeetCode 3746](https://leetcode.com/problems/minimum-string-length-after-balanced-removals/)

## Problem

Repeatedly remove a substring with equally many `a`s and `b`s. How short can the string get?

## Example

```text
input:  "aabbab"
output: 0
```

## Approach

Any string with both letters has a removable `ab` or `ba`, so only the **surplus** letter survives.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

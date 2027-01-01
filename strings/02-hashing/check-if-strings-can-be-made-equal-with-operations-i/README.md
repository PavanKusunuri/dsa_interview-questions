# Equal After Swaps Two Apart I

**Difficulty:** Easy · **Source:** [LeetCode 2839](https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-i/)

## Problem

Both strings have length 4; you may swap characters two positions apart. Can they be made equal?

## Example

```text
input:  "abcd", "cdab"
output: true
```

## Approach

Even and odd positions are independent groups; compare each group's sorted letters.

## Complexity

- Time: O(1)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

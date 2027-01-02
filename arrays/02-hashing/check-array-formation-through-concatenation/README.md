# Check Array Formation Through Concatenation

**Difficulty:** Easy · **Source:** [LeetCode 1640](https://leetcode.com/problems/check-array-formation-through-concatenation/)

## Problem

Can the pieces be concatenated, in some order, into the array?

## Example

```text
input:  [15, 88], [[88], [15]]
output: true
```

## Approach

Values are distinct, so **look up the piece by its first value** and check the rest follows.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

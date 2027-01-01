# Isomorphic Strings

**Difficulty:** Easy · **Source:** [LeetCode 205](https://leetcode.com/problems/isomorphic-strings/)

## Problem

Can characters of `s` be renamed, one-to-one and consistently, to produce `t`?

## Example

```text
input:  "egg", "add"
output: true
```

## Approach

The mapping must hold in **both** directions. Compare, for each position, where each character was last seen: in an isomorphic pair the two histories always agree.

## Complexity

- Time: O(n)
- Space: O(k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

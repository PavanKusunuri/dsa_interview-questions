# Add Binary

**Difficulty:** Easy · **Source:** [LeetCode 67](https://leetcode.com/problems/add-binary/)

## Problem

Add two binary strings without converting the whole thing to a built-in integer.

## Example

```text
input:  "11", "1"
output: "100"
```

## Approach

Walk both from the right with a carry, exactly like adding on paper. (`bin(int(a,2)+int(b,2))` works in Python but dodges the question.)

## Complexity

- Time: O(max(n, m))
- Space: O(max(n, m))

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

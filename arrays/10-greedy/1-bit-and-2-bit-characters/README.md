# 1-bit and 2-bit Characters

**Difficulty:** Easy · **Source:** [LeetCode 717](https://leetcode.com/problems/1-bit-and-2-bit-characters/)

## Problem

Is the final `0` necessarily a one-bit character?

## Example

```text
input:  [1, 0, 0]
output: true
```

## Approach

**Decode from the left**, stepping two after a `1` and one after a `0`, and see where the last step lands.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

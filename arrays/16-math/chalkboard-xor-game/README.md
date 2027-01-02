# Chalkboard XOR Game

**Difficulty:** Hard · **Source:** [LeetCode 810](https://leetcode.com/problems/chalkboard-xor-game/)

## Problem

Players erase numbers; whoever makes the XOR zero loses. Does the first player win?

## Example

```text
input:  [1, 1, 2]
output: false
```

## Approach

Alice wins if the XOR **already is zero** or if the count is **even**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

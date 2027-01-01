# Pyramid Transition Matrix

**Difficulty:** Medium · **Source:** [LeetCode 756](https://leetcode.com/problems/pyramid-transition-matrix/)

## Problem

Each block sits on two others, and only listed triples are allowed. Can you build a pyramid to the top from `bottom`?

## Example

```text
input:  "BCD", ["BCC", "CDE", "CEA", "FFF"]
output: true
```

## Approach

Build the next row from all choices for each adjacent pair, and memoise rows that were already tried.

## Complexity

- Time: exponential, pruned by memoisation
- Space: O(number of rows seen)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

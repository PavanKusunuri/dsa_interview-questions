# Super Washing Machines

**Difficulty:** Hard · **Source:** [LeetCode 517](https://leetcode.com/problems/super-washing-machines/)

## Problem

Fewest moves to even out dresses when each machine passes at most one per move.

## Example

```text
input:  [1, 0, 5]
output: 3
```

## Approach

The answer is the largest of any **flow across a boundary** and any machine's surplus.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

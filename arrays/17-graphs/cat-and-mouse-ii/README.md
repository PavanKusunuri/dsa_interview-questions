# Cat and Mouse II

**Difficulty:** Hard · **Source:** [LeetCode 1728](https://leetcode.com/problems/cat-and-mouse-ii/)

## Problem

A cat and a mouse move in a grid racing for food. Can the mouse force a win?

## Example

```text
input:  ["####F", "#C...", "M...."], 1, 2
output: true
```

## Approach

**Retrograde analysis** over states (mouse, cat, turn): start from decided positions and propagate wins backwards.

## Complexity

- Time: O(cells^2 * jump)
- Space: O(cells^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

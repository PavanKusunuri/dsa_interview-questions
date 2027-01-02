# Minimum Moves to Spread Stones Over Grid

**Difficulty:** Medium · **Source:** [LeetCode 2850](https://leetcode.com/problems/minimum-moves-to-spread-stones-over-grid/)

## Problem

Fewest adjacent moves to leave one stone in every cell of a 3x3 grid.

## Example

```text
input:  [[1, 1, 0], [1, 1, 1], [1, 2, 1]]
output: 3
```

## Approach

**Match each spare stone to an empty cell**, minimising total Manhattan distance with a bitmask search.

## Complexity

- Time: O(2^k * k)
- Space: O(2^k)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

# Number of Black Blocks

**Difficulty:** Medium · **Source:** [LeetCode 2768](https://leetcode.com/problems/number-of-black-blocks/)

## Problem

How many 2x2 blocks contain 0, 1, 2, 3 or 4 black cells.

## Example

```text
input:  3, 3, [[0, 0]]
output: [3, 1, 0, 0, 0]
```

## Approach

Each black cell touches **at most four blocks**; count only those.

## Complexity

- Time: O(c)
- Space: O(c)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

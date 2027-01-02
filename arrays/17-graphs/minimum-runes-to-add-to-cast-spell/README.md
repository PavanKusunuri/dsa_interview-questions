# Minimum Runes to Add to Cast Spell

**Difficulty:** Hard · **Source:** [LeetCode 3383](https://leetcode.com/problems/minimum-runes-to-add-to-cast-spell/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Magic flows along directed links from crystals. Return the fewest links to add so every point receives it.

## Example

```text
input:  6, [0], [0, 1, 2, 3], [1, 2, 3, 0]
output: 2
```

## Approach

Condense **strongly connected components**; each source component without a crystal needs one link.

## Complexity

- Time: O(n + m)
- Space: O(n + m)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

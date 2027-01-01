# Letter Tile Possibilities

**Difficulty:** Medium · **Source:** [LeetCode 1079](https://leetcode.com/problems/letter-tile-possibilities/)

## Problem

Count the distinct non-empty sequences that can be formed from the tiles.

## Example

```text
input:  "AAB"
output: 8
```

## Approach

Backtrack over letter **counts** rather than tile positions; identical tiles then never create duplicate sequences. Each chosen letter counts one sequence plus its extensions.

## Complexity

- Time: O(number of sequences * 26)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

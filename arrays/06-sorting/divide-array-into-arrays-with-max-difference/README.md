# Divide Array Into Arrays With Max Difference

**Difficulty:** Medium · **Source:** [LeetCode 2966](https://leetcode.com/problems/divide-array-into-arrays-with-max-difference/)

## Problem

Split into triples whose values differ by at most `k`.

## Example

```text
input:  [1, 3, 4, 8, 7, 9, 3, 5, 1], 2
output: [[1, 1, 3], [3, 4, 5], [7, 8, 9]]
```

## Approach

**Sort and cut into consecutive triples**; if one fails, no arrangement works.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

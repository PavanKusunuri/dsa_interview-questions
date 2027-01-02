# Count Number of Teams

**Difficulty:** Medium · **Source:** [LeetCode 1395](https://leetcode.com/problems/count-number-of-teams/)

## Problem

Count triples in index order whose ratings rise or fall.

## Example

```text
input:  [2, 5, 3, 4, 1]
output: 3
```

## Approach

Fix the **middle soldier** and count smaller and larger ratings on each side.

## Complexity

- Time: O(n^2)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

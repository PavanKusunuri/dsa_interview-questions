# Total Score of Dungeon Runs

**Difficulty:** Medium · **Source:** [LeetCode 3771](https://leetcode.com/problems/total-score-of-dungeon-runs/)

## Problem

Total points over every starting room of a dungeon.

## Example

```text
input:  11, [3, 6, 7], [4, 2, 5]
output: 3
```

## Approach

For each room **binary search the damage prefix** for the starts that still reach its requirement.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)

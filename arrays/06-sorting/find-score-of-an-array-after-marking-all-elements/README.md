# Find Score of an Array After Marking All Elements

**Difficulty:** Medium · **Source:** [LeetCode 2593](https://leetcode.com/problems/find-score-of-an-array-after-marking-all-elements/)

## Problem

Score from repeatedly taking the smallest unmarked value and marking its neighbours.

## Example

```text
input:  [2, 1, 3, 4, 5, 2]
output: 7
```

## Approach

**Visit indices in (value, index) order**, skipping marked ones.

## Complexity

- Time: O(n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
